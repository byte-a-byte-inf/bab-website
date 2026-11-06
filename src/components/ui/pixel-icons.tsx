import * as React from "react";
import { cn } from "@/lib/utils";

export type PixelIconProps = React.SVGProps<SVGSVGElement>;

function BasePixelIcon({
  className,
  children,
  ...props
}: PixelIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      fillRule="evenodd"
      clipRule="evenodd"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={cn("inline-block size-4 shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

/** Play / Executar Código */
export function PixelPlay(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <path d="M6 4h2v2h2v2h2v2h2v4h-2v2h-2v2H8v2H6V4z" />
    </BasePixelIcon>
  );
}

/** Plus / Adicionar / Criar */
export function PixelPlus(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7V4z" />
    </BasePixelIcon>
  );
}

/** Close / X / Fechar */
export function PixelClose(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="5" y="5" width="2" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="13" y="13" width="2" height="2" />
      <rect x="15" y="15" width="2" height="2" />
      <rect x="17" y="17" width="2" height="2" />
      <rect x="17" y="5" width="2" height="2" />
      <rect x="15" y="7" width="2" height="2" />
      <rect x="13" y="9" width="2" height="2" />
      <rect x="9" y="13" width="2" height="2" />
      <rect x="7" y="15" width="2" height="2" />
      <rect x="5" y="17" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** Check / Aprovado / Correto */
export function PixelCheck(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="4" y="12" width="2" height="2" />
      <rect x="6" y="14" width="2" height="2" />
      <rect x="8" y="16" width="2" height="2" />
      <rect x="10" y="14" width="2" height="2" />
      <rect x="12" y="12" width="2" height="2" />
      <rect x="14" y="10" width="2" height="2" />
      <rect x="16" y="8" width="2" height="2" />
      <rect x="18" y="6" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** ArrowLeft / Voltar */
export function PixelArrowLeft(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="4" y="11" width="16" height="2" />
      <rect x="6" y="9" width="2" height="2" />
      <rect x="8" y="7" width="2" height="2" />
      <rect x="10" y="5" width="2" height="2" />
      <rect x="6" y="13" width="2" height="2" />
      <rect x="8" y="15" width="2" height="2" />
      <rect x="10" y="17" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** ArrowRight / Avançar */
export function PixelArrowRight(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="4" y="11" width="16" height="2" />
      <rect x="16" y="9" width="2" height="2" />
      <rect x="14" y="7" width="2" height="2" />
      <rect x="12" y="5" width="2" height="2" />
      <rect x="16" y="13" width="2" height="2" />
      <rect x="14" y="15" width="2" height="2" />
      <rect x="12" y="17" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** Download / Exportar CSV */
export function PixelDownload(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="11" y="3" width="2" height="10" />
      <rect x="9" y="11" width="2" height="2" />
      <rect x="7" y="9" width="2" height="2" />
      <rect x="13" y="11" width="2" height="2" />
      <rect x="15" y="9" width="2" height="2" />
      <rect x="11" y="13" width="2" height="2" />
      <rect x="4" y="17" width="2" height="4" />
      <rect x="18" y="17" width="2" height="4" />
      <rect x="6" y="19" width="12" height="2" />
    </BasePixelIcon>
  );
}

/** Upload / Importar CSV */
export function PixelUpload(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="11" y="5" width="2" height="10" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="9" y="5" width="2" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="13" y="5" width="2" height="2" />
      <rect x="15" y="7" width="2" height="2" />
      <rect x="4" y="17" width="2" height="4" />
      <rect x="18" y="17" width="2" height="4" />
      <rect x="6" y="19" width="12" height="2" />
    </BasePixelIcon>
  );
}

/** Trash / Excluir (Lixeira Pixel-Art Simétrica) */
export function PixelTrash(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      {/* Alça superior */}
      <rect x="9" y="2" width="6" height="2" />
      {/* Tampa */}
      <rect x="3" y="4" width="18" height="2" />
      {/* Paredes laterais do cesto */}
      <rect x="5" y="6" width="2" height="12" />
      <rect x="17" y="6" width="2" height="12" />
      {/* Base com canto chanfrado pixel-art */}
      <rect x="7" y="18" width="10" height="2" />
      {/* Grade interna (2 colunas verticais simétricas) */}
      <rect x="9" y="8" width="2" height="8" />
      <rect x="13" y="8" width="2" height="8" />
    </BasePixelIcon>
  );
}

/** Terminal / Console Python (Janela com prompt >_ nítido) */
export function PixelTerminal(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      {/* Moldura externa da janela do terminal */}
      <rect x="2" y="3" width="20" height="2" />
      <rect x="2" y="19" width="20" height="2" />
      <rect x="2" y="5" width="2" height="14" />
      <rect x="20" y="5" width="2" height="14" />
      {/* Barra divisória de título da janela */}
      <rect x="4" y="7" width="16" height="2" />
      {/* Prompt ">" em pixel-art */}
      <rect x="6" y="10" width="2" height="2" />
      <rect x="8" y="12" width="2" height="2" />
      <rect x="6" y="14" width="2" height="2" />
      {/* Cursor "_" */}
      <rect x="12" y="14" width="5" height="2" />
    </BasePixelIcon>
  );
}

/** User / Perfil */
export function PixelUser(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      {/* Cabeça */}
      <rect x="9" y="3" width="6" height="2" />
      <rect x="7" y="5" width="2" height="6" />
      <rect x="15" y="5" width="2" height="6" />
      <rect x="9" y="11" width="6" height="2" />
      {/* Ombros / Corpo */}
      <rect x="6" y="15" width="12" height="2" />
      <rect x="4" y="17" width="2" height="4" />
      <rect x="18" y="17" width="2" height="4" />
    </BasePixelIcon>
  );
}

/** Logout / Sair */
export function PixelLogout(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="4" y="3" width="8" height="2" />
      <rect x="4" y="5" width="2" height="14" />
      <rect x="4" y="19" width="8" height="2" />
      <rect x="9" y="11" width="11" height="2" />
      <rect x="16" y="9" width="2" height="2" />
      <rect x="14" y="7" width="2" height="2" />
      <rect x="16" y="13" width="2" height="2" />
      <rect x="14" y="15" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** Sparkles / Destaque / Prova */
export function PixelSparkles(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="11" y="2" width="2" height="4" />
      <rect x="9" y="6" width="2" height="2" />
      <rect x="13" y="6" width="2" height="2" />
      <rect x="5" y="8" width="4" height="2" />
      <rect x="15" y="8" width="4" height="2" />
      <rect x="9" y="10" width="2" height="2" />
      <rect x="13" y="10" width="2" height="2" />
      <rect x="11" y="12" width="2" height="4" />
      <rect x="17" y="14" width="2" height="2" />
      <rect x="15" y="16" width="6" height="2" />
      <rect x="17" y="18" width="2" height="2" />
      <rect x="4" y="15" width="2" height="2" />
      <rect x="2" y="17" width="6" height="2" />
      <rect x="4" y="19" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** Clock / Cronômetro */
export function PixelClock(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="7" y="2" width="10" height="2" />
      <rect x="4" y="4" width="3" height="2" />
      <rect x="17" y="4" width="3" height="2" />
      <rect x="2" y="6" width="2" height="12" />
      <rect x="20" y="6" width="2" height="12" />
      <rect x="4" y="18" width="3" height="2" />
      <rect x="17" y="18" width="3" height="2" />
      <rect x="7" y="20" width="10" height="2" />
      {/* Ponteiros */}
      <rect x="11" y="7" width="2" height="6" />
      <rect x="13" y="11" width="4" height="2" />
    </BasePixelIcon>
  );
}

/** Lock / Bloqueado */
export function PixelLock(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      {/* Arco do cadeado */}
      <rect x="8" y="3" width="8" height="2" />
      <rect x="6" y="5" width="2" height="5" />
      <rect x="16" y="5" width="2" height="5" />
      {/* Corpo do cadeado */}
      <rect x="4" y="10" width="16" height="2" />
      <rect x="4" y="12" width="2" height="7" />
      <rect x="18" y="12" width="2" height="7" />
      <rect x="4" y="19" width="16" height="2" />
      {/* Fechadura */}
      <rect x="11" y="14" width="2" height="3" />
    </BasePixelIcon>
  );
}

/** Code / Questão de Código */
export function PixelCode(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      {/* "<" */}
      <rect x="8" y="6" width="2" height="2" />
      <rect x="6" y="8" width="2" height="2" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="2" y="12" width="2" height="2" />
      <rect x="4" y="14" width="2" height="2" />
      <rect x="6" y="16" width="2" height="2" />
      <rect x="8" y="18" width="2" height="2" />
      {/* ">" */}
      <rect x="14" y="6" width="2" height="2" />
      <rect x="16" y="8" width="2" height="2" />
      <rect x="18" y="10" width="2" height="2" />
      <rect x="20" y="12" width="2" height="2" />
      <rect x="18" y="14" width="2" height="2" />
      <rect x="16" y="16" width="2" height="2" />
      <rect x="14" y="18" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** Edit / Editar */
export function PixelEdit(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="15" y="3" width="2" height="2" />
      <rect x="17" y="5" width="2" height="2" />
      <rect x="19" y="7" width="2" height="2" />
      <rect x="13" y="5" width="2" height="2" />
      <rect x="11" y="7" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="7" y="11" width="2" height="2" />
      <rect x="5" y="13" width="2" height="2" />
      <rect x="17" y="9" width="2" height="2" />
      <rect x="15" y="11" width="2" height="2" />
      <rect x="13" y="13" width="2" height="2" />
      <rect x="11" y="15" width="2" height="2" />
      <rect x="9" y="17" width="2" height="2" />
      <rect x="3" y="15" width="2" height="6" />
      <rect x="5" y="19" width="4" height="2" />
    </BasePixelIcon>
  );
}

/** Copy / Duplicar Atividade */
export function PixelCopy(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      {/* Folha de trás */}
      <rect x="4" y="2" width="12" height="2" />
      <rect x="4" y="4" width="2" height="12" />
      {/* Folha da frente */}
      <rect x="8" y="6" width="12" height="2" />
      <rect x="8" y="20" width="12" height="2" />
      <rect x="8" y="8" width="2" height="12" />
      <rect x="18" y="8" width="2" height="12" />
    </BasePixelIcon>
  );
}

/** Eye / Inspecionar Submissão */
export function PixelEye(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="7" y="5" width="10" height="2" />
      <rect x="4" y="7" width="3" height="2" />
      <rect x="17" y="7" width="3" height="2" />
      <rect x="2" y="9" width="2" height="2" />
      <rect x="20" y="9" width="2" height="2" />
      <rect x="1" y="11" width="2" height="2" />
      <rect x="21" y="11" width="2" height="2" />
      <rect x="2" y="13" width="2" height="2" />
      <rect x="20" y="13" width="2" height="2" />
      <rect x="4" y="15" width="3" height="2" />
      <rect x="17" y="15" width="3" height="2" />
      <rect x="7" y="17" width="10" height="2" />
      {/* Pupila */}
      <rect x="10" y="9" width="4" height="2" />
      <rect x="9" y="11" width="6" height="2" />
      <rect x="10" y="13" width="4" height="2" />
    </BasePixelIcon>
  );
}

/** Alert / Aviso / Erro */
export function PixelAlert(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      <rect x="11" y="3" width="2" height="2" />
      <rect x="9" y="5" width="2" height="4" />
      <rect x="13" y="5" width="2" height="4" />
      <rect x="7" y="9" width="2" height="4" />
      <rect x="15" y="9" width="2" height="4" />
      <rect x="5" y="13" width="2" height="4" />
      <rect x="17" y="13" width="2" height="4" />
      <rect x="3" y="17" width="2" height="2" />
      <rect x="19" y="17" width="2" height="2" />
      <rect x="3" y="19" width="18" height="2" />
      {/* Ponto de exclamação */}
      <rect x="11" y="9" width="2" height="5" />
      <rect x="11" y="16" width="2" height="2" />
    </BasePixelIcon>
  );
}

/** Trophy / Pontuação / Média */
export function PixelTrophy(props: PixelIconProps) {
  return (
    <BasePixelIcon {...props}>
      {/* Borda superior da taça */}
      <rect x="6" y="3" width="12" height="2" />
      {/* Paredes da taça */}
      <rect x="6" y="5" width="2" height="6" />
      <rect x="16" y="5" width="2" height="6" />
      {/* Alças laterais */}
      <rect x="2" y="5" width="4" height="2" />
      <rect x="2" y="7" width="2" height="4" />
      <rect x="4" y="11" width="2" height="2" />
      <rect x="18" y="5" width="4" height="2" />
      <rect x="20" y="7" width="2" height="4" />
      <rect x="18" y="11" width="2" height="2" />
      {/* Base da taça e pedestal */}
      <rect x="8" y="11" width="8" height="2" />
      <rect x="10" y="13" width="4" height="2" />
      <rect x="11" y="15" width="2" height="4" />
      <rect x="7" y="19" width="10" height="2" />
    </BasePixelIcon>
  );
}
