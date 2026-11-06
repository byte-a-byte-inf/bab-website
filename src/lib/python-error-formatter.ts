import type { PythonErrorDetails } from "./python-runner";

export interface FormattedPythonError extends PythonErrorDetails {
  friendlyTitlePt: string;
  friendlyMessagePt: string;
  offendingCodeLine: string | null;
  cleanTraceback: string;
}

/**
 * Remove frames internos do Pyodide (`_pyodide`, `<exec>`) do traceback bruto,
 * mantendo apenas os frames referentes ao `<codigo_aluno.py>` e a exceção final.
 */
export function cleanPythonTraceback(rawTraceback: string): string {
  if (!rawTraceback) return "";

  const lines = rawTraceback.replace(/\r\n/g, "\n").split("\n");
  const keptLines: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("Traceback (most recent call last):")) {
      keptLines.push("Rastreamento do erro (Traceback):");
      i++;
      continue;
    }

    const fileMatch = line.match(/^\s*File "([^"]+)", line (\d+)(?:, in (.*))?$/);
    if (fileMatch) {
      const filename = fileMatch[1];
      const lineNo = fileMatch[2];
      const scope = fileMatch[3] || "<module>";

      if (filename === "<codigo_aluno.py>") {
        const scopeLabel =
          scope === "<module>" ? "no código principal" : `na função '${scope}'`;
        keptLines.push(`  Arquivo "seu_codigo.py", linha ${lineNo}, ${scopeLabel}`);
        i++;
        while (
          i < lines.length &&
          (lines[i].startsWith("    ") || /^\s*\^+\s*$/.test(lines[i]))
        ) {
          keptLines.push(lines[i]);
          i++;
        }
        continue;
      } else {
        i++;
        while (
          i < lines.length &&
          (lines[i].startsWith("    ") || /^\s*\^+\s*$/.test(lines[i]))
        ) {
          i++;
        }
        continue;
      }
    }

    if (line.trim().length > 0) {
      keptLines.push(line);
    }
    i++;
  }

  return keptLines.join("\n").trim();
}

function inferErrorLine(
  errorLine: number | null | undefined,
  rawTraceback: string
): number | null {
  if (typeof errorLine === "number" && errorLine > 0) {
    return errorLine;
  }

  if (!rawTraceback) return null;

  const matches = [
    ...rawTraceback.matchAll(/File "<codigo_aluno\.py>", line (\d+)/g),
  ];
  if (matches.length > 0) {
    const lastMatch = matches[matches.length - 1];
    const parsed = parseInt(lastMatch[1], 10);
    if (!Number.isNaN(parsed)) {
      return parsed;
    }
  }

  return null;
}

/**
 * Traduz erros do Python em explicações acessíveis para iniciantes,
 * sem jargões técnicos e sem exemplos hipotéticos que possam não corresponder ao caso real.
 */
export function formatPythonErrorPt(
  error: PythonErrorDetails,
  studentCode?: string
): FormattedPythonError {
  const errorType = error.errorType || "Error";
  const rawMessage = error.errorMessage || "";
  const rawTraceback = error.rawTraceback || "";
  const lineNo = inferErrorLine(error.errorLine, rawTraceback);

  let offendingCodeLine: string | null = null;
  if (studentCode && lineNo && lineNo > 0) {
    const codeLines = studentCode.replace(/\r\n/g, "\n").split("\n");
    if (lineNo <= codeLines.length) {
      offendingCodeLine = codeLines[lineNo - 1];
    }
  }

  const cleanTraceback = cleanPythonTraceback(rawTraceback);

  if (errorType === "TimeoutError") {
    return {
      ...error,
      errorLine: lineNo,
      friendlyTitlePt: error.friendlyTitlePt || "Tempo Limite Excedido (5s)",
      friendlyMessagePt:
        error.friendlyMessagePt ||
        "O programa demorou mais de 5 segundos para terminar e foi interrompido automaticamente.",
      offendingCodeLine,
      cleanTraceback: cleanTraceback || rawTraceback,
    };
  }

  let friendlyTitlePt = "Erro de Execução";
  let friendlyMessagePt =
    "Ocorreu um problema durante a execução desta linha do programa.";

  switch (errorType) {
    case "SyntaxError": {
      friendlyTitlePt = "Erro de Escrita no Código";
      if (rawMessage.includes("was never closed")) {
        friendlyMessagePt =
          "Um parêntese, colchete ou chave foi aberto e não foi fechado.";
      } else if (rawMessage.includes("expected ':'")) {
        friendlyMessagePt = "Faltou colocar dois-pontos ':' no final desta linha.";
      } else if (
        rawMessage.includes("unterminated string literal") ||
        rawMessage.includes("EOL while scanning string literal")
      ) {
        friendlyMessagePt =
          "Um texto entre aspas foi iniciado e não foi fechado.";
      } else {
        friendlyMessagePt =
          "O Python não conseguiu entender esta linha porque a forma como o comando foi escrito é inválida.";
      }
      break;
    }

    case "IndentationError":
    case "TabError": {
      friendlyTitlePt = "Espaçamento Incorreto";
      if (rawMessage.includes("expected an indented block")) {
        friendlyMessagePt =
          "Faltou dar espaços no início desta linha para indicar que ela pertence ao bloco acima.";
      } else {
        friendlyMessagePt =
          "Os espaços no início desta linha estão desalinhados em relação ao bloco de código.";
      }
      break;
    }

    case "NameError": {
      friendlyTitlePt = "Nome Não Reconhecido";
      const nameMatch = rawMessage.match(/name '([^']+)' is not defined/);
      if (nameMatch) {
        friendlyMessagePt = `O Python não conhece '${nameMatch[1]}'. Esse nome ainda não foi criado ou foi digitado incorretamente.`;
      } else {
        friendlyMessagePt =
          "Um nome de variável ou função foi usado sem ter sido criado antes.";
      }
      break;
    }

    case "TypeError": {
      friendlyTitlePt = "Tipos Que Não Combinam";
      if (
        rawMessage.includes("can only concatenate str") ||
        rawMessage.includes("unsupported operand type")
      ) {
        friendlyMessagePt =
          "Não é possível realizar essa operação misturando esses tipos de dados.";
      } else if (rawMessage.includes("positional argument")) {
        friendlyMessagePt =
          "A função recebeu uma quantidade de valores diferente do que ela precisa.";
      } else {
        friendlyMessagePt =
          "Um valor de tipo incompatível foi usado nesta operação ou chamada de função.";
      }
      break;
    }

    case "ValueError": {
      friendlyTitlePt = "Conversão Inválida";
      const intMatch = rawMessage.match(
        /invalid literal for int\(\) with base 10: '([^']*)'/
      );
      if (intMatch) {
        const badVal = intMatch[1];
        friendlyMessagePt =
          badVal === ""
            ? "O comando int() recebeu um texto vazio e não pôde transformá-lo em número inteiro."
            : `O comando int() tentou transformar '${badVal}' em número inteiro, mas esse texto não é um número válido.`;
      } else {
        friendlyMessagePt =
          "Um comando recebeu um valor que não pôde ser convertido ou processado.";
      }
      break;
    }

    case "ZeroDivisionError": {
      friendlyTitlePt = "Divisão por Zero";
      friendlyMessagePt =
        "O programa tentou dividir um número por zero (0), o que não é possível.";
      break;
    }

    case "IndexError": {
      friendlyTitlePt = "Posição Inexistente";
      friendlyMessagePt =
        "O programa tentou acessar uma posição que não existe dentro da lista ou do texto.";
      break;
    }

    case "KeyError": {
      friendlyTitlePt = "Chave Inexistente";
      friendlyMessagePt = `A chave ${rawMessage} procurada não existe dentro do dicionário.`;
      break;
    }

    case "EOFError": {
      friendlyTitlePt = "Faltaram Dados na Entrada";
      friendlyMessagePt =
        "O comando input() tentou ler mais uma linha, mas todos os dados de entrada disponíveis já haviam acabado.";
      break;
    }

    case "RecursionError": {
      friendlyTitlePt = "Repetição Sem Fim na Função";
      friendlyMessagePt =
        "A função chamou a si mesma tantas vezes seguidas sem parar que o Python precisou interrompê-la.";
      break;
    }

    case "AttributeError": {
      friendlyTitlePt = "Comando Inexistente para este Tipo";
      friendlyMessagePt =
        "Esse tipo de dado não possui o comando ou propriedade que foi chamado após o ponto.";
      break;
    }

    default:
      break;
  }

  return {
    ...error,
    errorLine: lineNo,
    friendlyTitlePt,
    friendlyMessagePt,
    offendingCodeLine,
    cleanTraceback: cleanTraceback || rawTraceback,
  };
}
