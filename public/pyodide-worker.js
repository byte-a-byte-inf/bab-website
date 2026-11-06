/* eslint-disable no-undef */
/**
 * Web Worker dedicado para execução de Python 3 no navegador via Pyodide (WebAssembly).
 * Suporta:
 *  - Modo STDIN_STDOUT: input() e print() simulados via buffer sem prompt bloqueante.
 *  - Modo FUNCTION: invocação direta de função Python com argumentos JSON e retorno verificado.
 */

const PYODIDE_INDEX_URL = "https://cdn.jsdelivr.net/pyodide/v0.26.2/full/";

let pyodideReadyPromise = null;
let pyodideInstance = null;

/**
 * Script Python interno responsável por executar o código do aluno em namespace isolado,
 * simulando stdin/stdout sem bloqueio e capturando tracebacks detalhados com número de linha.
 */
const PYTHON_HARNESS_CODE = `
import sys
import io
import json
import time
import builtins
import traceback

def _normalize_output(text):
    if text is None:
        return ""
    lines = str(text).replace("\\r\\n", "\\n").replace("\\r", "\\n").split("\\n")
    trimmed_lines = [line.rstrip() for line in lines]
    return "\\n".join(trimmed_lines).strip()

def _extract_student_traceback(exc):
    tb_lines = traceback.extract_tb(exc.__traceback__)
    student_line = None
    for frame in reversed(tb_lines):
        if frame.filename == "<codigo_aluno.py>":
            student_line = frame.lineno
            break
    if student_line is None and isinstance(exc, SyntaxError) and exc.lineno:
        student_line = exc.lineno
    raw_tb = "".join(traceback.format_exception(type(exc), exc, exc.__traceback__))
    return {
        "errorType": type(exc).__name__,
        "errorMessage": str(exc),
        "errorLine": student_line,
        "rawTraceback": raw_tb,
    }

def _run_student_code_once(code_str, mode, stdin_text="", function_name=None):
    stdout_buf = io.StringIO()
    stderr_buf = io.StringIO()
    old_stdout = sys.stdout
    old_stderr = sys.stderr
    old_input = builtins.input

    # Prepara fila de linhas para input() não-bloqueante
    if stdin_text is None:
        stdin_lines = []
    elif stdin_text == "":
        stdin_lines = []
    else:
        stdin_lines = str(stdin_text).replace("\\r\\n", "\\n").replace("\\r", "\\n").split("\\n")

    line_idx = 0

    def _simulated_input(prompt=""):
        nonlocal line_idx
        if line_idx >= len(stdin_lines):
            raise EOFError(
                "Fim da entrada padrão (EOF): seu código chamou input() mais vezes do que a quantidade de linhas disponíveis na entrada."
            )
        val = stdin_lines[line_idx]
        line_idx += 1
        return val

    sys.stdout = stdout_buf
    sys.stderr = stderr_buf
    builtins.input = _simulated_input

    start_time = time.perf_counter()
    return_value_str = None
    error_info = None

    try:
        user_globals = {"__name__": "__main__"}
        compiled = compile(code_str, "<codigo_aluno.py>", "exec")
        exec(compiled, user_globals)

        if mode == "FUNCTION":
            if not function_name:
                raise ValueError("Nome da função esperado não foi configurado na questão.")
            if function_name not in user_globals or not callable(user_globals[function_name]):
                raise NameError(
                    f"A função '{function_name}' não foi encontrada no seu código. Verifique se o nome em 'def {function_name}(...)' está correto."
                )

            fn = user_globals[function_name]
            raw_arg = (stdin_text or "").strip()
            if raw_arg == "":
                args = []
            else:
                try:
                    parsed = json.loads(raw_arg)
                    if isinstance(parsed, list):
                        args = parsed
                    else:
                        args = [parsed]
                except Exception:
                    args = [raw_arg]

            result = fn(*args)
            return_value_str = str(result)
    except BaseException as exc:
        error_info = _extract_student_traceback(exc)
    finally:
        elapsed_ms = round((time.perf_counter() - start_time) * 1000, 2)
        sys.stdout = old_stdout
        sys.stderr = old_stderr
        builtins.input = old_input

    stdout_val = stdout_buf.getvalue()
    stderr_val = stderr_buf.getvalue()

    actual_output = return_value_str if mode == "FUNCTION" else stdout_val

    return {
        "ok": error_info is None,
        "stdout": stdout_val,
        "stderr": stderr_val,
        "returnValue": return_value_str,
        "actualOutput": _normalize_output(actual_output),
        "executionTimeMs": elapsed_ms,
        "error": error_info,
    }

def execute_payload_json(payload_json):
    payload = json.loads(payload_json)
    action = payload.get("action", "RUN_SINGLE")
    code_str = payload.get("code", "")
    mode = payload.get("evaluationMode", "STDIN_STDOUT")
    function_name = payload.get("functionName", None)

    if action == "RUN_SINGLE":
        stdin_text = payload.get("stdin", "")
        res = _run_student_code_once(code_str, mode, stdin_text, function_name)
        return json.dumps(res)

    if action == "RUN_TEST_CASES":
        test_cases = payload.get("testCases", [])
        results = []
        passed_count = 0

        for idx, tc in enumerate(test_cases):
            tc_input = tc.get("input", "")
            expected_raw = tc.get("expectedOutput", "")
            expected_norm = _normalize_output(expected_raw)

            single = _run_student_code_once(code_str, mode, tc_input, function_name)
            actual_norm = single["actualOutput"]
            passed = bool(single["ok"] and (actual_norm == expected_norm))

            if passed:
                passed_count += 1

            results.append({
                "id": tc.get("id", f"tc-{idx + 1}"),
                "order": tc.get("order", idx + 1),
                "isHidden": bool(tc.get("isHidden", False)),
                "input": tc_input,
                "expectedOutput": expected_norm,
                "actualOutput": actual_norm,
                "stdout": single["stdout"],
                "stderr": single["stderr"],
                "returnValue": single["returnValue"],
                "passed": passed,
                "executionTimeMs": single["executionTimeMs"],
                "error": single["error"],
            })

        total = len(results)
        return json.dumps({
            "ok": True,
            "passedTests": passed_count,
            "totalTests": total,
            "allPassed": total > 0 and passed_count == total,
            "results": results,
        })

    return json.dumps({
        "ok": False,
        "error": {"errorType": "WorkerError", "errorMessage": f"Ação inválida: {action}", "errorLine": None, "rawTraceback": ""},
    })
`;

async function ensurePyodideLoaded() {
  if (pyodideInstance) {
    return pyodideInstance;
  }

  if (!pyodideReadyPromise) {
    self.postMessage({
      type: "STATUS",
      status: "LOADING",
      message: "Carregando interpretador Python 3 (Pyodide WebAssembly)...",
    });

    pyodideReadyPromise = (async () => {
      importScripts(`${PYODIDE_INDEX_URL}pyodide.js`);
      const pyodide = await self.loadPyodide({
        indexURL: PYODIDE_INDEX_URL,
      });
      await pyodide.runPythonAsync(PYTHON_HARNESS_CODE);
      pyodideInstance = pyodide;

      self.postMessage({
        type: "STATUS",
        status: "READY",
        message: "Python 3 pronto para execução.",
      });

      return pyodide;
    })();
  }

  return pyodideReadyPromise;
}

self.onmessage = async (event) => {
  const { id, action, payload } = event.data || {};

  try {
    const pyodide = await ensurePyodideLoaded();

    if (action === "INIT") {
      self.postMessage({
        id,
        type: "INIT_DONE",
        ok: true,
      });
      return;
    }

    if (action === "RUN_SINGLE" || action === "RUN_TEST_CASES") {
      const executeFn = pyodide.globals.get("execute_payload_json");
      const requestJson = JSON.stringify({
        action,
        ...(payload || {}),
      });
      const responseJson = executeFn(requestJson);
      executeFn.destroy();

      const parsed = JSON.parse(responseJson);
      self.postMessage({
        id,
        type: "RESULT",
        ...parsed,
      });
      return;
    }

    self.postMessage({
      id,
      type: "RESULT",
      ok: false,
      error: {
        errorType: "WorkerError",
        errorMessage: `Ação desconhecida no Worker: ${action}`,
        errorLine: null,
        rawTraceback: "",
      },
    });
  } catch (err) {
    self.postMessage({
      id,
      type: "RESULT",
      ok: false,
      error: {
        errorType: "RuntimeError",
        errorMessage: err instanceof Error ? err.message : String(err),
        errorLine: null,
        rawTraceback: err instanceof Error && err.stack ? err.stack : String(err),
      },
    });
  }
};
