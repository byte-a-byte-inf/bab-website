/**
 * Cliente gerenciador do Web Worker Pyodide (Python 3 no navegador via WebAssembly).
 * Inclui proteção contra loops infinitos (`while True`) com timeout padrão de 5 segundos,
 * terminação imediata da thread travada (`worker.terminate()`), recriação automática do Worker
 * e formatação amigável de tracebacks em português indicando a linha do erro.
 */

import { formatPythonErrorPt } from "./python-error-formatter";

export type EvaluationModeType = "STDIN_STDOUT" | "FUNCTION";

export type PyodideEngineStatus =
  | "IDLE"
  | "LOADING"
  | "READY"
  | "RUNNING"
  | "ERROR";

export interface PythonErrorDetails {
  errorType: string;
  errorMessage: string;
  errorLine: number | null;
  rawTraceback: string;
  friendlyTitlePt?: string;
  friendlyMessagePt?: string;
  offendingCodeLine?: string | null;
  cleanTraceback?: string;
}

export interface PythonSingleResult {
  ok: boolean;
  timedOut?: boolean;
  stdout: string;
  stderr: string;
  returnValue: string | null;
  actualOutput: string;
  executionTimeMs: number;
  error: PythonErrorDetails | null;
}

export interface TestCaseInputItem {
  id?: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  order?: number;
}

export interface TestCaseExecutionResult {
  id: string;
  order: number;
  isHidden: boolean;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  stdout: string;
  stderr: string;
  returnValue: string | null;
  passed: boolean;
  executionTimeMs: number;
  error: PythonErrorDetails | null;
}

export interface PythonTestSuiteResult {
  ok: boolean;
  timedOut?: boolean;
  passedTests: number;
  totalTests: number;
  allPassed: boolean;
  results: TestCaseExecutionResult[];
  error?: PythonErrorDetails | null;
}

export interface RunPythonSingleOptions {
  code: string;
  stdin?: string;
  evaluationMode?: EvaluationModeType;
  functionName?: string | null;
  timeoutMs?: number;
}

export interface RunPythonTestCasesOptions {
  code: string;
  testCases: TestCaseInputItem[];
  evaluationMode?: EvaluationModeType;
  functionName?: string | null;
  timeoutMs?: number;
}

export const DEFAULT_EXECUTION_TIMEOUT_MS = 5000;
const INIT_TIMEOUT_MS = 45000;

type StatusListener = (status: PyodideEngineStatus, message?: string) => void;

interface PendingRequest {
  id: string;
  resolve: (value: Record<string, unknown>) => void;
  reject: (reason: Error) => void;
  timeoutId: ReturnType<typeof setTimeout>;
}

class PyodideWorkerManager {
  private worker: Worker | null = null;
  private status: PyodideEngineStatus = "IDLE";
  private statusMessage = "Interpretador Python aguardando inicialização.";
  private listeners = new Set<StatusListener>();
  private pendingRequests = new Map<string, PendingRequest>();
  private initPromise: Promise<void> | null = null;
  private requestCounter = 0;

  public getStatus(): { status: PyodideEngineStatus; message: string } {
    return { status: this.status, message: this.statusMessage };
  }

  public subscribe(listener: StatusListener): () => void {
    this.listeners.add(listener);
    listener(this.status, this.statusMessage);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private setStatus(status: PyodideEngineStatus, message?: string) {
    this.status = status;
    if (message) {
      this.statusMessage = message;
    }
    for (const listener of this.listeners) {
      listener(this.status, this.statusMessage);
    }
  }

  private ensureWorkerInstance(): Worker {
    if (typeof window === "undefined") {
      throw new Error(
        "O motor Pyodide Web Worker só pode ser executado no navegador."
      );
    }

    if (!this.worker) {
      const worker = new Worker("/pyodide-worker.js");

      worker.onmessage = (event: MessageEvent) => {
        const data = event.data || {};

        if (data.type === "STATUS") {
          if (data.status === "LOADING") {
            this.setStatus("LOADING", data.message);
          } else if (data.status === "READY") {
            this.setStatus("READY", data.message);
          }
          return;
        }

        const { id } = data;
        if (id && this.pendingRequests.has(id)) {
          const pending = this.pendingRequests.get(id)!;
          clearTimeout(pending.timeoutId);
          this.pendingRequests.delete(id);
          pending.resolve(data);
        }
      };

      worker.onerror = (err) => {
        this.setStatus("ERROR", "Falha no Web Worker do Python.");
        for (const [, pending] of this.pendingRequests) {
          clearTimeout(pending.timeoutId);
          pending.reject(
            new Error(err.message || "Erro interno no Web Worker Python.")
          );
        }
        this.pendingRequests.clear();
      };

      this.worker = worker;
    }

    return this.worker;
  }

  /**
   * Termina imediatamente o Worker atual (ex: em caso de `while True`)
   * e prepara uma nova instância limpa em background.
   */
  public terminateAndRecreateWorker(reasonMessage?: string): void {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }

    for (const [, pending] of this.pendingRequests) {
      clearTimeout(pending.timeoutId);
      pending.reject(
        new Error(
          reasonMessage ||
            "Execução interrompida pelo gerenciador de timeout."
        )
      );
    }
    this.pendingRequests.clear();
    this.initPromise = null;
    this.setStatus(
      "IDLE",
      "Reiniciando interpretador Python após interrupção..."
    );

    // Recria e pré-aquece um novo Worker em background
    if (typeof window !== "undefined") {
      setTimeout(() => {
        this.init().catch(() => {
          // Silencia erro de pré-aquecimento em background
        });
      }, 50);
    }
  }

  public async init(): Promise<void> {
    if (this.status === "READY" && this.worker) {
      return;
    }

    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = (async () => {
      try {
        await this.sendAction("INIT", {}, INIT_TIMEOUT_MS, false);
        this.setStatus("READY", "Python 3 pronto para execução.");
      } catch (err) {
        this.initPromise = null;
        this.setStatus(
          "ERROR",
          err instanceof Error ? err.message : "Erro ao inicializar Pyodide."
        );
        throw err;
      }
    })();

    return this.initPromise;
  }

  public async sendAction(
    action: "INIT" | "RUN_SINGLE" | "RUN_TEST_CASES",
    payload: Record<string, unknown>,
    timeoutMs: number,
    killOnTimeout = true
  ): Promise<Record<string, unknown>> {
    const worker = this.ensureWorkerInstance();
    const id = `py-req-${++this.requestCounter}-${Date.now()}`;

    if (action !== "INIT") {
      this.setStatus("RUNNING", "Executando código Python...");
    }

    return new Promise<Record<string, unknown>>((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        this.pendingRequests.delete(id);
        if (killOnTimeout) {
          this.terminateAndRecreateWorker(
            `Tempo limite de execução excedido (${Math.round(timeoutMs / 1000)}s).`
          );
        }
        const timeoutErr = new Error("TIMEOUT_EXCEEDED");
        timeoutErr.name = "TimeoutError";
        reject(timeoutErr);
      }, timeoutMs);

      this.pendingRequests.set(id, {
        id,
        resolve: (val) => {
          if (action !== "INIT" && this.worker) {
            this.setStatus("READY", "Python 3 pronto para execução.");
          }
          resolve(val);
        },
        reject: (err) => {
          if (action !== "INIT" && this.worker) {
            this.setStatus("READY", "Python 3 pronto para execução.");
          }
          reject(err);
        },
        timeoutId,
      });

      worker.postMessage({
        id,
        action,
        payload,
      });
    });
  }
}

const workerManager = new PyodideWorkerManager();

export function subscribePyodideStatus(listener: StatusListener): () => void {
  return workerManager.subscribe(listener);
}

export function getPyodideStatus(): {
  status: PyodideEngineStatus;
  message: string;
} {
  return workerManager.getStatus();
}

export async function initPyodideWorker(): Promise<void> {
  return workerManager.init();
}

export function terminateAndRecreatePyodideWorker(): void {
  workerManager.terminateAndRecreateWorker();
}

function createTimeoutErrorDetails(
  timeoutMs: number,
  studentCode?: string
): PythonErrorDetails {
  const seconds = Math.round(timeoutMs / 1000);
  return formatPythonErrorPt(
    {
      errorType: "TimeoutError",
      errorMessage: `Tempo limite de ${seconds} segundos excedido durante a execução.`,
      errorLine: null,
      rawTraceback: `TimeoutError: A execução do código ultrapassou o limite de ${seconds}s e foi interrompida automaticamente.`,
      friendlyTitlePt: `Tempo Limite Excedido (${seconds}s)`,
      friendlyMessagePt: `O programa demorou mais de ${seconds} segundos para terminar e foi interrompido automaticamente.`,
    },
    studentCode
  );
}

/**
 * Executa o código Python do aluno uma única vez (ex: aba Entrada Personalizada / Playground).
 * Garante que o Pyodide esteja carregado antes de iniciar a contagem regressiva de 5s.
 */
export async function runPythonSingle(
  options: RunPythonSingleOptions
): Promise<PythonSingleResult> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_EXECUTION_TIMEOUT_MS;
  const evaluationMode = options.evaluationMode ?? "STDIN_STDOUT";

  await workerManager.init();

  const startWall = performance.now();
  try {
    const raw = await workerManager.sendAction(
      "RUN_SINGLE",
      {
        code: options.code,
        stdin: options.stdin ?? "",
        evaluationMode,
        functionName: options.functionName ?? null,
      },
      timeoutMs,
      true
    );

    const rawError = (raw.error as PythonErrorDetails | null) ?? null;
    const formattedError = rawError
      ? formatPythonErrorPt(rawError, options.code)
      : null;

    return {
      ok: Boolean(raw.ok),
      timedOut: false,
      stdout: String(raw.stdout ?? ""),
      stderr: String(raw.stderr ?? ""),
      returnValue: raw.returnValue != null ? String(raw.returnValue) : null,
      actualOutput: String(raw.actualOutput ?? ""),
      executionTimeMs:
        typeof raw.executionTimeMs === "number"
          ? raw.executionTimeMs
          : Math.round(performance.now() - startWall),
      error: formattedError,
    };
  } catch (err) {
    if (err instanceof Error && err.name === "TimeoutError") {
      return {
        ok: false,
        timedOut: true,
        stdout: "",
        stderr: "",
        returnValue: null,
        actualOutput: "",
        executionTimeMs: timeoutMs,
        error: createTimeoutErrorDetails(timeoutMs, options.code),
      };
    }

    return {
      ok: false,
      timedOut: false,
      stdout: "",
      stderr: "",
      returnValue: null,
      actualOutput: "",
      executionTimeMs: Math.round(performance.now() - startWall),
      error: formatPythonErrorPt(
        {
          errorType: "WorkerError",
          errorMessage: err instanceof Error ? err.message : String(err),
          errorLine: null,
          rawTraceback:
            err instanceof Error ? err.stack || err.message : String(err),
        },
        options.code
      ),
    };
  }
}

/**
 * Executa o código Python do aluno contra uma bateria de casos de teste.
 * Se houver loop infinito em qualquer caso de teste, interrompe em 5s, recria o Worker e retorna diagnóstico.
 */
export async function runPythonTestCases(
  options: RunPythonTestCasesOptions
): Promise<PythonTestSuiteResult> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_EXECUTION_TIMEOUT_MS;
  const evaluationMode = options.evaluationMode ?? "STDIN_STDOUT";

  await workerManager.init();

  try {
    const raw = await workerManager.sendAction(
      "RUN_TEST_CASES",
      {
        code: options.code,
        testCases: options.testCases,
        evaluationMode,
        functionName: options.functionName ?? null,
      },
      timeoutMs,
      true
    );

    const rawResults = Array.isArray(raw.results) ? raw.results : [];
    const results: TestCaseExecutionResult[] = rawResults.map(
      (item: Record<string, unknown>, idx: number) => {
        const itemErr = (item.error as PythonErrorDetails | null) ?? null;
        return {
          id: String(item.id ?? `tc-${idx + 1}`),
          order: typeof item.order === "number" ? item.order : idx + 1,
          isHidden: Boolean(item.isHidden),
          input: String(item.input ?? ""),
          expectedOutput: String(item.expectedOutput ?? ""),
          actualOutput: String(item.actualOutput ?? ""),
          stdout: String(item.stdout ?? ""),
          stderr: String(item.stderr ?? ""),
          returnValue:
            item.returnValue != null ? String(item.returnValue) : null,
          passed: Boolean(item.passed),
          executionTimeMs:
            typeof item.executionTimeMs === "number" ? item.executionTimeMs : 0,
          error: itemErr ? formatPythonErrorPt(itemErr, options.code) : null,
        };
      }
    );

    const passedTests =
      typeof raw.passedTests === "number"
        ? raw.passedTests
        : results.filter((r) => r.passed).length;
    const totalTests =
      typeof raw.totalTests === "number" ? raw.totalTests : results.length;

    const topError = (raw.error as PythonErrorDetails | null) ?? null;

    return {
      ok: Boolean(raw.ok),
      timedOut: false,
      passedTests,
      totalTests,
      allPassed: totalTests > 0 && passedTests === totalTests,
      results,
      error: topError ? formatPythonErrorPt(topError, options.code) : null,
    };
  } catch (err) {
    if (err instanceof Error && err.name === "TimeoutError") {
      const timeoutError = createTimeoutErrorDetails(timeoutMs, options.code);
      const fallbackResults: TestCaseExecutionResult[] = options.testCases.map(
        (tc, idx) => ({
          id: tc.id ?? `tc-${idx + 1}`,
          order: tc.order ?? idx + 1,
          isHidden: Boolean(tc.isHidden),
          input: tc.input,
          expectedOutput: tc.expectedOutput.trim(),
          actualOutput: "",
          stdout: "",
          stderr: "",
          returnValue: null,
          passed: false,
          executionTimeMs: timeoutMs,
          error: timeoutError,
        })
      );

      return {
        ok: false,
        timedOut: true,
        passedTests: 0,
        totalTests: options.testCases.length,
        allPassed: false,
        results: fallbackResults,
        error: timeoutError,
      };
    }

    const genericError = formatPythonErrorPt(
      {
        errorType: "WorkerError",
        errorMessage: err instanceof Error ? err.message : String(err),
        errorLine: null,
        rawTraceback:
          err instanceof Error ? err.stack || err.message : String(err),
      },
      options.code
    );

    return {
      ok: false,
      timedOut: false,
      passedTests: 0,
      totalTests: options.testCases.length,
      allPassed: false,
      results: [],
      error: genericError,
    };
  }
}

export { formatPythonErrorPt, cleanPythonTraceback } from "./python-error-formatter";
export type { FormattedPythonError } from "./python-error-formatter";
