"use client";

import * as React from "react";
import {
  Play,
  Plus,
  Check,
  Terminal,
  Code2,
  Clock,
  Lock,
  Trophy,
  Download,
  Upload,
  Copy,
  Pencil,
  Eye,
  AlertTriangle,
  Trash2,
  User,
  LogOut,
  X,
  ArrowLeft,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PixelPlay,
  PixelPlus,
  PixelCheck,
  PixelTerminal,
  PixelCode,
  PixelClock,
  PixelLock,
  PixelTrophy,
  PixelDownload,
  PixelUpload,
  PixelCopy,
  PixelEdit,
  PixelEye,
  PixelAlert,
  PixelTrash,
  PixelUser,
  PixelLogout,
  PixelClose,
  PixelArrowLeft,
  PixelArrowRight,
  PixelSparkles,
} from "@/components/ui/pixel-icons";

/**
 * 1. CONTRATO / PROTOCOLO DE ÍCONES
 * Qualquer biblioteca de ícones adicionada no futuro só precisa implementar
 * o mapeamento `IconProtocolRegistry` para os nomes semânticos abaixo.
 */
export type IconName =
  | "play"
  | "plus"
  | "check"
  | "terminal"
  | "code"
  | "clock"
  | "lock"
  | "trophy"
  | "download"
  | "upload"
  | "copy"
  | "edit"
  | "eye"
  | "alert"
  | "trash"
  | "user"
  | "logout"
  | "close"
  | "arrow-left"
  | "arrow-right"
  | "sparkles";

export type IconPackId = "pixel" | "lucide";

export type IconComponentProps = Omit<React.SVGProps<SVGSVGElement>, "name">;

export type IconProtocolRegistry = Record<
  IconName,
  React.ComponentType<IconComponentProps>
>;

/**
 * 2. IMPLEMENTAÇÕES DO PROTOCOLO
 */
export const PIXEL_ICON_REGISTRY: IconProtocolRegistry = {
  play: PixelPlay,
  plus: PixelPlus,
  check: PixelCheck,
  terminal: PixelTerminal,
  code: PixelCode,
  clock: PixelClock,
  lock: PixelLock,
  trophy: PixelTrophy,
  download: PixelDownload,
  upload: PixelUpload,
  copy: PixelCopy,
  edit: PixelEdit,
  eye: PixelEye,
  alert: PixelAlert,
  trash: PixelTrash,
  user: PixelUser,
  logout: PixelLogout,
  close: PixelClose,
  "arrow-left": PixelArrowLeft,
  "arrow-right": PixelArrowRight,
  sparkles: PixelSparkles,
};

export const LUCIDE_ICON_REGISTRY: IconProtocolRegistry = {
  play: Play,
  plus: Plus,
  check: Check,
  terminal: Terminal,
  code: Code2,
  clock: Clock,
  lock: Lock,
  trophy: Trophy,
  download: Download,
  upload: Upload,
  copy: Copy,
  edit: Pencil,
  eye: Eye,
  alert: AlertTriangle,
  trash: Trash2,
  user: User,
  logout: LogOut,
  close: X,
  "arrow-left": ArrowLeft,
  "arrow-right": ArrowRight,
  sparkles: Sparkles,
};

export const ICON_PACKS: Record<IconPackId, IconProtocolRegistry> = {
  pixel: PIXEL_ICON_REGISTRY,
  lucide: LUCIDE_ICON_REGISTRY,
};

/**
 * Define o pacote padrão de toda a aplicação.
 * Para trocar globalmente no código, basta alterar `DEFAULT_ICON_PACK`.
 */
export const DEFAULT_ICON_PACK: IconPackId = "pixel";

interface IconProtocolContextValue {
  pack: IconPackId;
  setPack: (pack: IconPackId) => void;
}

const IconProtocolContext = React.createContext<IconProtocolContextValue>({
  pack: DEFAULT_ICON_PACK,
  setPack: () => {},
});

export function IconProtocolProvider({
  defaultPack = DEFAULT_ICON_PACK,
  children,
}: {
  defaultPack?: IconPackId;
  children: React.ReactNode;
}) {
  const [pack, setPack] = React.useState<IconPackId>(defaultPack);
  const value = React.useMemo(() => ({ pack, setPack }), [pack]);
  return (
    <IconProtocolContext.Provider value={value}>
      {children}
    </IconProtocolContext.Provider>
  );
}

export function useIconProtocol() {
  return React.useContext(IconProtocolContext);
}

export interface AppIconProps extends IconComponentProps {
  name: IconName;
  /** Permite forçar um pacote específico se necessário */
  pack?: IconPackId;
}

/**
 * Componente Polimórfico de Ícone que resolve o ícone através do protocolo ativo.
 */
export function AppIcon({
  name,
  pack: overridePack,
  className,
  ...props
}: AppIconProps) {
  const { pack: contextPack } = useIconProtocol();
  const activePack = overridePack ?? contextPack;
  const Registry = ICON_PACKS[activePack] ?? PIXEL_ICON_REGISTRY;
  const Component = Registry[name];

  return (
    <Component
      aria-hidden="true"
      className={cn("inline-block size-4 shrink-0", className)}
      {...props}
    />
  );
}

/**
 * Helper para criar atalhos nomeados já conectados ao protocolo ativo.
 */
function createProtocolIcon(name: IconName) {
  const ProtocolIcon = (props: IconComponentProps) => (
    <AppIcon {...props} name={name} />
  );
  ProtocolIcon.displayName = `Icon(${name})`;
  return ProtocolIcon;
}

export const IconPlay = createProtocolIcon("play");
export const IconPlus = createProtocolIcon("plus");
export const IconCheck = createProtocolIcon("check");
export const IconTerminal = createProtocolIcon("terminal");
export const IconCode = createProtocolIcon("code");
export const IconClock = createProtocolIcon("clock");
export const IconLock = createProtocolIcon("lock");
export const IconTrophy = createProtocolIcon("trophy");
export const IconDownload = createProtocolIcon("download");
export const IconUpload = createProtocolIcon("upload");
export const IconCopy = createProtocolIcon("copy");
export const IconEdit = createProtocolIcon("edit");
export const IconEye = createProtocolIcon("eye");
export const IconAlert = createProtocolIcon("alert");
export const IconTrash = createProtocolIcon("trash");
export const IconUser = createProtocolIcon("user");
export const IconLogout = createProtocolIcon("logout");
export const IconClose = createProtocolIcon("close");
export const IconArrowLeft = createProtocolIcon("arrow-left");
export const IconArrowRight = createProtocolIcon("arrow-right");
export const IconSparkles = createProtocolIcon("sparkles");
export { AppIcon as Icon };
