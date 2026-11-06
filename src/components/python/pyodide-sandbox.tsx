"use client";

import * as React from "react";
import {
  runPythonSingle,
  runPythonTestCases,
  subscribePyodideStatus,
  type PyodideEngineStatus,
  type PythonSingleResult,
  type PythonTestSuiteResult,
  type EvaluationModeType,
} from "@/lib/python-runner";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icons";
import { PythonErrorCard } from "@/components/python/python-error-card";

const PRESETS = [
  {
    id: "stdin-sum",
    label: "1. Modo STDIN/STDOUT (Soma)",
    mode: "STDIN_STDOUT" as EvaluationModeType,
    functionName: null,
    code: `# Lê dois números inteiros sem bloquear o navegador
a = int(input())
b = int(input())
print(a + b)`,
    stdin: "15\n27",
    testCases: [
      { id: "tc-1", input: "5\n7", expectedOutput: "12", order: 1 },
      { id: "tc-2", input: "10\n-3", expectedOutput: "7", order: 2 },
    ],
  },
  {
    id: "function-palindrome",
    label: "2. Modo FUNCTION (Palíndromo)",
    mode: "FUNCTION" as EvaluationModeType,
    functionName: "eh_palindromo",
    code: `def eh_palindromo(texto: str) -> bool:
    limpo = texto.strip().lower()
    return limpo == limpo[::-1]`,
    stdin: '["arara"]',
    testCases: [
      { id: "tc-1", input: '["arara"]', expectedOutput: "True", order: 1 },
      { id: "tc-2", input: '["python"]', expectedOutput: "False", order: 2 },
    ],
  },
  {
    id: "friendly-error",
    label: "3. Traceback em Português (NameError)",
    mode: "STDIN_STDOUT" as EvaluationModeType,
    functionName: null,
    code: `nome = input()
mensagem = f"Olá, {nome}!"
# Erro proposital na linha 4 ('prnt' em vez de 'print'):
prnt(mensagem)`,
    stdin: "Ana",
    testCases: [
      { id: "tc-1", input: "Ana", expectedOutput: "Olá, Ana!", order: 1 },
    ],
  },
  {
    id: "infinite-loop",
    label: "4. Proteção contra Loop Infinito (5s)",
    mode: "STDIN_STDOUT" as EvaluationModeType,
    functionName: null,
    code: `# Este laço infinito será interrompido automaticamente em 5s
contador = 0
while True:
    contador += 1`,
    stdin: "",
    testCases: [
      { id: "tc-1", input: "", expectedOutput: "0", order: 1 },
    ],
  },
];

export function PyodideSandbox() {
  const [selectedPresetId, setSelectedPresetId] = React.useState(PRESETS[0].id);
  const [code, setCode] = React.useState(PRESETS[0].code);
  const [stdin, setStdin] = React.useState(PRESETS[0].stdin);
  const [mode, setMode] = React.useState<EvaluationModeType>(PRESETS[0].mode);
  const [functionName, setFunctionName] = React.useState<string | null>(
    PRESETS[0].functionName
  );
  const [engineStatus, setEngineStatus] =
    React.useState<PyodideEngineStatus>("IDLE");
  const [engineMessage, setEngineMessage] = React.useState<string>("");
  const [isRunning, setIsRunning] = React.useState(false);
  const [singleResult, setSingleResult] =
    React.useState<PythonSingleResult | null>(null);
  const [suiteResult, setSuiteResult] =
    React.useState<PythonTestSuiteResult | null>(null);

  React.useEffect(() => {
    return subscribePyodideStatus((status, msg) => {
      setEngineStatus(status);
      if (msg) setEngineMessage(msg);
    });
  }, []);

  const currentPreset =
    PRESETS.find((p) => p.id === selectedPresetId) || PRESETS[0];

  const handleSelectPreset = (presetId: string) => {
    const found = PRESETS.find((p) => p.id === presetId);
    if (!found) return;
    setSelectedPresetId(found.id);
    setCode(found.code);
    setStdin(found.stdin);
    setMode(found.mode);
    setFunctionName(found.functionName);
    setSingleResult(null);
    setSuiteResult(null);
  };

  const handleRunSingle = async () => {
    setIsRunning(true);
    setSuiteResult(null);
    try {
      const res = await runPythonSingle({
        code,
        stdin,
        evaluationMode: mode,
        functionName,
      });
      setSingleResult(res);
    } finally {
      setIsRunning(false);
    }
  };

  const handleRunTestCases = async () => {
    setIsRunning(true);
    setSingleResult(null);
    try {
      const res = await runPythonTestCases({
        code,
        testCases: currentPreset.testCases,
        evaluationMode: mode,
        functionName,
      });
      setSuiteResult(res);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <Card className="bg-white">
      <CardHeader className="border-b-2 border-zinc-200 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Icon name="terminal" className="size-5 text-zinc-900" />
              Motor Python 3 no Navegador (Pyodide Web Worker)
            </CardTitle>
            <CardDescription className="mt-1">
              Teste ao vivo os modos <code>STDIN_STDOUT</code>,{" "}
              <code>FUNCTION</code>, formatação de erros em português e proteção
              de 5s contra <code>while True</code>.
            </CardDescription>
          </div>

          <Badge
            variant={
              engineStatus === "READY"
                ? "success"
                : engineStatus === "RUNNING" || engineStatus === "LOADING"
                  ? "brand"
                  : engineStatus === "ERROR"
                    ? "danger"
                    : "default"
            }
            data-testid="pyodide-engine-status"
          >
            <Icon name="code" className="size-3.5" />
            Pyodide: {engineStatus}
          </Badge>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <Button
              key={preset.id}
              type="button"
              size="sm"
              variant={selectedPresetId === preset.id ? "primary" : "outline"}
              onClick={() => handleSelectPreset(preset.id)}
              data-testid={`preset-${preset.id}`}
            >
              {preset.label}
            </Button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="grid gap-6 pt-6 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="pyodide-code-input"
                className="text-xs font-bold uppercase tracking-wider text-zinc-700"
              >
                Código Python 3 ({mode}
                {functionName ? ` · def ${functionName}` : ""})
              </label>
              <span className="font-mono text-xs text-zinc-500">
                Timeout: 5000ms
              </span>
            </div>
            <textarea
              id="pyodide-code-input"
              data-testid="pyodide-code-textarea"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={7}
              spellCheck={false}
              className="w-full rounded-md border-2 border-zinc-900 bg-zinc-50 p-3 font-mono text-sm text-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>

          <div>
            <label
              htmlFor="pyodide-stdin-input"
              className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-zinc-700"
            >
              {mode === "FUNCTION"
                ? "Argumentos JSON para a função (ex: [\"arara\"])"
                : "Entrada Padrão (stdin para input())"}
            </label>
            <textarea
              id="pyodide-stdin-input"
              data-testid="pyodide-stdin-textarea"
              value={stdin}
              onChange={(e) => setStdin(e.target.value)}
              rows={2}
              spellCheck={false}
              className="w-full rounded-md border-2 border-zinc-900 bg-zinc-50 p-2.5 font-mono text-xs text-zinc-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              type="button"
              variant="secondary"
              disabled={isRunning}
              onClick={handleRunSingle}
              data-testid="btn-run-single"
            >
              <Icon name="play" className="size-4" />
              {isRunning ? "Executando..." : "Executar Entrada Personalizada"}
            </Button>

            <Button
              type="button"
              variant="primary"
              disabled={isRunning}
              onClick={handleRunTestCases}
              data-testid="btn-run-testcases"
            >
              <Icon name="check" className="size-4" />
              {isRunning
                ? "Avaliando..."
                : `Rodar Casos de Teste (${currentPreset.testCases.length})`}
            </Button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-700">
              Saída do Console / Diagnóstico
            </span>
            {engineMessage && (
              <span className="text-xs text-zinc-500">{engineMessage}</span>
            )}
          </div>

          {!singleResult && !suiteResult && (
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-sm text-zinc-600">
              <Icon name="terminal" className="mb-2 size-6 text-zinc-500" />
              <p className="font-semibold text-zinc-800">
                Pronto para testar no Web Worker
              </p>
              <p className="mt-1 max-w-sm text-xs text-zinc-500">
                Selecione um dos cenários acima e clique em{" "}
                <strong>Executar Entrada Personalizada</strong> ou{" "}
                <strong>Rodar Casos de Teste</strong>.
              </p>
            </div>
          )}

          {singleResult && (
            <div className="space-y-3" data-testid="single-result-box">
              <div className="flex items-center justify-between rounded-md border-2 border-zinc-900 bg-zinc-100 px-3 py-2 text-xs font-semibold">
                <span>
                  Status:{" "}
                  {singleResult.ok ? (
                    <span className="text-emerald-700">Sucesso</span>
                  ) : singleResult.timedOut ? (
                    <span className="text-red-700">Timeout (5s)</span>
                  ) : (
                    <span className="text-red-700">Erro de Execução</span>
                  )}
                </span>
                <span className="font-mono text-zinc-600">
                  {singleResult.executionTimeMs}ms
                </span>
              </div>

              {singleResult.ok && (
                <div className="rounded-md border-2 border-zinc-900 bg-zinc-900 p-3 font-mono text-xs text-zinc-100">
                  <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-400">
                    {mode === "FUNCTION"
                      ? "Valor Retornado (return):"
                      : "Saída Padrão (stdout):"}
                  </div>
                  <pre
                    className="whitespace-pre-wrap text-brand"
                    data-testid="single-output-pre"
                  >
                    {singleResult.actualOutput || "(saída vazia)"}
                  </pre>
                </div>
              )}

              {singleResult.error && (
                <PythonErrorCard error={singleResult.error} />
              )}
            </div>
          )}

          {suiteResult && (
            <div className="space-y-3" data-testid="suite-result-box">
              <div className="flex items-center justify-between rounded-md border-2 border-zinc-900 bg-zinc-100 px-3 py-2 text-xs font-semibold">
                <span>
                  Casos de Teste Aprovados:{" "}
                  <strong
                    className={
                      suiteResult.allPassed
                        ? "text-emerald-700"
                        : "text-red-700"
                    }
                    data-testid="suite-summary-score"
                  >
                    {suiteResult.passedTests}/{suiteResult.totalTests}
                  </strong>
                </span>
                <Badge
                  variant={suiteResult.allPassed ? "success" : "danger"}
                >
                  {suiteResult.allPassed ? "Todos Aprovados" : "Falhou"}
                </Badge>
              </div>

              <div className="space-y-2.5">
                {suiteResult.results.map((tc, idx) => (
                  <div
                    key={tc.id}
                    className={`rounded-md border-2 p-3 text-xs ${
                      tc.passed
                        ? "border-emerald-700 bg-emerald-50/70"
                        : "border-red-700 bg-red-50/70"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <span className="flex items-center gap-1.5">
                        <Icon
                          name={tc.passed ? "check" : "close"}
                          className="size-4"
                        />
                        Caso de Teste #{idx + 1}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-600">
                        {tc.executionTimeMs}ms
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[11px]">
                      <div className="rounded border border-zinc-300 bg-white p-2">
                        <span className="block text-[10px] font-sans font-semibold text-zinc-500">
                          Entrada:
                        </span>
                        <pre className="mt-0.5 whitespace-pre-wrap">
                          {tc.input || "(vazio)"}
                        </pre>
                      </div>
                      <div className="rounded border border-zinc-300 bg-white p-2">
                        <span className="block text-[10px] font-sans font-semibold text-zinc-500">
                          Esperado:
                        </span>
                        <pre className="mt-0.5 whitespace-pre-wrap">
                          {tc.expectedOutput}
                        </pre>
                      </div>
                      <div className="rounded border border-zinc-300 bg-white p-2">
                        <span className="block text-[10px] font-sans font-semibold text-zinc-500">
                          Obtido:
                        </span>
                        <pre className="mt-0.5 whitespace-pre-wrap">
                          {tc.actualOutput || "(vazio)"}
                        </pre>
                      </div>
                    </div>

                    {tc.error && (
                      <div className="mt-2">
                        <PythonErrorCard error={tc.error} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
