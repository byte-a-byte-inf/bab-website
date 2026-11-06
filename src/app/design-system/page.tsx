"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  useIconProtocol,
  AppIcon,
  IconPlay as PixelPlay,
  IconPlus as PixelPlus,
  IconDownload as PixelDownload,
  IconUpload as PixelUpload,
  IconTrash as PixelTrash,
  IconCheck as PixelCheck,
  IconTerminal as PixelTerminal,
  IconSparkles as PixelSparkles,
  IconArrowLeft as PixelArrowLeft,
  IconArrowRight as PixelArrowRight,
  IconUser as PixelUser,
  IconLogout as PixelLogout,
  IconClose as PixelClose,
  IconClock as PixelClock,
  IconLock as PixelLock,
  IconCode as PixelCode,
  IconEdit as PixelEdit,
  IconCopy as PixelCopy,
  IconEye as PixelEye,
  IconAlert as PixelAlert,
  IconTrophy as PixelTrophy,
  type IconName,
} from "@/components/ui/icons";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Textarea,
} from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import { EmptyState } from "@/components/ui/empty-state";
import { PyodideSandbox } from "@/components/python/pyodide-sandbox";

const COLOR_ROLES = [
  {
    name: "Canvas Principal",
    surface: "#F8F8F5",
    foreground: "#18181B",
    token: "bg-[#F8F8F5] / text-zinc-900",
    contrast: "17.8:1 · AAA",
    sample: "Fundo de página com padrão pontilhado sutil",
  },
  {
    name: "Destaque Primário Byte-a-Byte",
    surface: "#FFCE09",
    foreground: "#09090B",
    token: "bg-brand / text-zinc-950",
    contrast: "14.1:1 · AAA",
    sample: "Botões primários, cabeçalhos de destaque e badges da marca",
  },
  {
    name: "Superfície de Destaque Suave",
    surface: "#FFF7CC",
    foreground: "#18181B",
    token: "bg-brand-soft / text-zinc-900",
    contrast: "18.2:1 · AAA",
    sample: "Containers de ícone SVG, callouts e hover de botões outline",
  },
  {
    name: "Superfície de Card Elevado",
    surface: "#FFFFFF",
    foreground: "#18181B",
    token: "bg-white / text-zinc-900",
    contrast: "19.3:1 · AAA",
    sample: "Cards de turmas, tarefas semanais, modais e painéis",
  },
  {
    name: "Tinta Pixel-Art Oficial",
    surface: "#3B3B3B",
    foreground: "#FFFFFF",
    token: "bg-ink / text-white",
    contrast: "11.2:1 · AAA",
    sample: "Cor original dos vetores tipográficos de logo-full.svg",
  },
  {
    name: "Ação Secundária Escura",
    surface: "#18181B",
    foreground: "#FFFFFF",
    token: "bg-zinc-900 / text-white",
    contrast: "19.3:1 · AAA",
    sample: "Botões secundários, bordas estruturais (2px) e sombra pixel",
  },
];

const PALETTE_SWATCHES = [
  { label: "Brand Yellow", hex: "#FFCE09", token: "brand" },
  { label: "Brand Hover", hex: "#E5B800", token: "brand-hover" },
  { label: "Brand Soft", hex: "#FFF7CC", token: "brand-soft" },
  { label: "Ink Oficial", hex: "#3B3B3B", token: "ink" },
  { label: "Border & Shadow", hex: "#18181B", token: "ink-dark / zinc-900" },
  { label: "Muted Copy", hex: "#52525B", token: "ink-muted / zinc-600" },
  { label: "Paper Canvas", hex: "#F8F8F5", token: "bg-[#F8F8F5]" },
  { label: "Pure Surface", hex: "#FFFFFF", token: "bg-white" },
];

const OFFICIAL_ASSETS = [
  {
    name: "logo-full.svg",
    path: "/assets/logo-full.svg",
    dimensions: "786 × 178",
    usage: "Cabeçalho principal (Navbar) e tela de login",
    wide: true,
  },
  {
    name: "logo-onlyname.svg",
    path: "/assets/logo-onlyname.svg",
    dimensions: "636 × 116",
    usage: "Rodapé institucional e assinaturas compactas",
    wide: true,
  },
  {
    name: "computer.svg",
    path: "/assets/computer.svg",
    dimensions: "500 × 500",
    usage: "IDE Python, motor Pyodide e estado vazio de código",
    wide: false,
  },
  {
    name: "folder+cursor.svg",
    path: "/assets/folder+cursor.svg",
    dimensions: "500 × 500",
    usage: "Tarefas semanais interativas e estados vazios de atividades",
    wide: false,
  },
  {
    name: "folder.svg",
    path: "/assets/folder.svg",
    dimensions: "500 × 500",
    usage: "Cards de Turmas, Prova Final e repositórios de questões",
    wide: false,
  },
  {
    name: "cursor.svg",
    path: "/assets/cursor.svg",
    dimensions: "500 × 500",
    usage: "Indicadores de seleção, ações rápidas e estados interativos",
    wide: false,
  },
];

const PIXEL_ICON_LIST: {
  name: IconName;
  label: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}[] = [
  { name: "play", label: "Executar", Icon: PixelPlay },
  { name: "plus", label: "Criar / Novo", Icon: PixelPlus },
  { name: "check", label: "Aprovado", Icon: PixelCheck },
  { name: "terminal", label: "Console", Icon: PixelTerminal },
  { name: "code", label: "Código Python", Icon: PixelCode },
  { name: "clock", label: "Cronômetro", Icon: PixelClock },
  { name: "lock", label: "Bloqueado", Icon: PixelLock },
  { name: "trophy", label: "Nota / Média", Icon: PixelTrophy },
  { name: "download", label: "Exportar CSV", Icon: PixelDownload },
  { name: "upload", label: "Importar CSV", Icon: PixelUpload },
  { name: "copy", label: "Duplicar", Icon: PixelCopy },
  { name: "edit", label: "Editar", Icon: PixelEdit },
  { name: "eye", label: "Inspecionar", Icon: PixelEye },
  { name: "alert", label: "Alerta / Erro", Icon: PixelAlert },
  { name: "trash", label: "Excluir", Icon: PixelTrash },
  { name: "user", label: "Perfil", Icon: PixelUser },
  { name: "logout", label: "Sair", Icon: PixelLogout },
  { name: "close", label: "Fechar", Icon: PixelClose },
  { name: "arrow-left", label: "Voltar", Icon: PixelArrowLeft },
  { name: "arrow-right", label: "Avançar", Icon: PixelArrowRight },
  { name: "sparkles", label: "Destaque", Icon: PixelSparkles },
];

export default function DesignSystemPage() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const { pack, setPack } = useIconProtocol();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F5] bg-grid-pattern">
      <Navbar
        user={{
          name: "Preview Design System",
          email: "design@byteabyte.dev",
          role: "COORDINATOR",
        }}
        rightSlot={
          <Link href="/">
            <Button variant="outline" size="sm">
              <PixelArrowLeft className="size-4" />
              <span>Voltar ao Início</span>
            </Button>
          </Link>
        }
      />

      {/* Sub-navigation Anchors */}
      <div className="sticky top-16 z-30 border-b-2 border-zinc-900 bg-[#FFF7CC]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-2.5 text-xs font-bold text-zinc-900 sm:px-6">
          <span className="mr-2 rounded bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-brand">
            DESIGN SYSTEM v1.0
          </span>
          <a
            href="#foundations"
            className="rounded-md px-2.5 py-1 hover:bg-brand"
          >
            1. Fundações & Cores
          </a>
          <a
            href="#typography"
            className="rounded-md px-2.5 py-1 hover:bg-brand"
          >
            2. Tipografia & Elevação
          </a>
          <a href="#assets" className="rounded-md px-2.5 py-1 hover:bg-brand">
            3. SVGs & Ícones Pixel-Art
          </a>
          <a href="#actions" className="rounded-md px-2.5 py-1 hover:bg-brand">
            4. Botões & Badges
          </a>
          <a href="#inputs" className="rounded-md px-2.5 py-1 hover:bg-brand">
            5. Formulários & Inputs
          </a>
          <a
            href="#compositions"
            className="rounded-md px-2.5 py-1 hover:bg-brand"
          >
            6. Cards, Modais & Empty States
          </a>
          <a href="#do-dont" className="rounded-md px-2.5 py-1 hover:bg-brand">
            7. Do & Don&apos;t
          </a>
        </div>
      </div>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-16 px-4 py-10 sm:px-6">
        {/* Hero Overview */}
        <section className="flex flex-col gap-4 rounded-2xl border-2 border-zinc-900 bg-white p-8 shadow-pixel">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Badge variant="brand">Identidade Visual Oficial · Light Mode</Badge>
            <span className="font-mono text-xs text-zinc-500">
              Cor Primária: #FFCE09 · Tinta: #3B3B3B · Bordas: 2px solid #18181B
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
            Sistema de Design Byte-a-Byte
          </h1>
          <p className="max-w-3xl text-base text-zinc-600">
            Linguagem visual construída a partir dos vetores pixel-art oficiais
            do curso Byte-a-Byte. Combina superfícies claras de alto contraste
            com amarelo vibrante (<code className="font-mono">#FFCE09</code>),
            ícones 100% em pixel-art (<code className="font-mono">24×24 crispEdges</code>),
            contornos estruturais de <code className="font-mono">2px</code> e
            sombras táteis deslocadas (<code className="font-mono">shadow-pixel</code>).
          </p>
        </section>

        {/* 1. Foundations: Color Roles & Palette */}
        <section id="foundations" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              1. Papéis de Cor e Paleta (Light Mode)
            </h2>
            <p className="text-sm text-zinc-600">
              Pares de superfície + texto verificados com contraste WCAG AAA e
              tokens semânticos do Tailwind CSS.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {COLOR_ROLES.map((role) => (
              <div
                key={role.name}
                style={{
                  backgroundColor: role.surface,
                  color: role.foreground,
                }}
                className="flex flex-col justify-between gap-4 rounded-xl border-2 border-zinc-900 p-5 shadow-pixel-sm"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-3xl font-black leading-none">Aa</span>
                  <span
                    style={{
                      borderColor: role.foreground,
                    }}
                    className="rounded border px-2 py-0.5 font-mono text-[11px] font-bold"
                  >
                    {role.contrast}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-base font-bold">{role.name}</span>
                  <span className="font-mono text-xs opacity-85">
                    {role.token} ({role.surface})
                  </span>
                  <p className="pt-1 text-xs opacity-80">{role.sample}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Swatches row */}
          <Card>
            <CardHeader>
              <CardTitle>Swatches da Paleta Base</CardTitle>
              <CardDescription>
                Valores hexadecimais mapeados em tailwind.config.ts e
                src/app/globals.css.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
                {PALETTE_SWATCHES.map((swatch) => (
                  <div
                    key={swatch.label}
                    className="flex flex-col overflow-hidden rounded-lg border-2 border-zinc-900 bg-white"
                  >
                    <div
                      className="h-14 w-full border-b-2 border-zinc-900"
                      style={{ backgroundColor: swatch.hex }}
                    />
                    <div className="flex flex-col gap-0.5 p-2">
                      <span className="truncate text-xs font-bold text-zinc-900">
                        {swatch.label}
                      </span>
                      <span className="font-mono text-[11px] text-zinc-600">
                        {swatch.hex}
                      </span>
                      <span className="truncate font-mono text-[10px] text-zinc-500">
                        {swatch.token}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 2. Typography & Elevation */}
        <section id="typography" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              2. Tipografia, Bordas e Elevação Tátil
            </h2>
            <p className="text-sm text-zinc-600">
              Combinação de Inter para leitura de enunciados/interfaces e
              JetBrains Mono para código Python, entradas de teste e cronômetros.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Escala Tipográfica</CardTitle>
              <CardDescription>
                Espécimes reais aplicados nas telas do Coordenador e do Aluno.
              </CardDescription>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-2 border-zinc-900 text-xs font-bold text-zinc-600">
                    <th className="py-2.5 pr-4">Papel</th>
                    <th className="py-2.5 pr-4">Classes / Especificação</th>
                    <th className="py-2.5">Espécime</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200">
                  <tr>
                    <td className="py-4 pr-4 font-mono text-xs font-semibold">
                      Display Hero
                    </td>
                    <td className="py-4 pr-4 font-mono text-xs text-zinc-500">
                      Inter · 36-54px · 800 (extrabold)
                    </td>
                    <td className="py-4 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                      Aprenda Python escrevendo código.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-mono text-xs font-semibold">
                      Section Header
                    </td>
                    <td className="py-4 pr-4 font-mono text-xs text-zinc-500">
                      Inter · 24px · 800 (extrabold)
                    </td>
                    <td className="py-4 text-xl font-extrabold text-zinc-950">
                      Turma Byte-a-Byte 2026.2
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-mono text-xs font-semibold">
                      Card Title
                    </td>
                    <td className="py-4 pr-4 font-mono text-xs text-zinc-500">
                      Inter · 18px · 700 (bold)
                    </td>
                    <td className="py-4 text-lg font-bold text-zinc-950">
                      Semana 1 — Variáveis, Entrada/Saída e Operadores
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-mono text-xs font-semibold">
                      Body Copy
                    </td>
                    <td className="py-4 pr-4 font-mono text-xs text-zinc-500">
                      Inter · 14-16px · 400 · max 75ch
                    </td>
                    <td className="py-4 text-sm text-zinc-700">
                      Leia dois números inteiros da entrada padrão e imprima a
                      soma entre eles.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-4 pr-4 font-mono text-xs font-semibold">
                      Code / Stdin / Stdout
                    </td>
                    <td className="py-4 pr-4 font-mono text-xs text-zinc-500">
                      JetBrains Mono · 13px · 500
                    </td>
                    <td className="py-4 font-mono text-xs text-zinc-900">
                      def eh_palindromo(texto: str) -&gt; bool: return
                      texto.lower() == texto[::-1].lower()
                    </td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>

          {/* Elevation & Radius */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex flex-col gap-2 rounded-xl border-2 border-zinc-900 bg-white p-5 shadow-pixel-sm">
              <span className="font-mono text-xs font-bold text-zinc-500">
                shadow-pixel-sm (2px 2px 0 #18181B)
              </span>
              <p className="text-sm font-semibold text-zinc-900">
                Elevação de Botões e Containers de Ícone
              </p>
              <p className="text-xs text-zinc-600">
                Desloca 1px ao pressionar (active:translate-x-[1px]
                active:shadow-none) para feedback mecânico.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-xl border-2 border-zinc-900 bg-white p-5 shadow-pixel">
              <span className="font-mono text-xs font-bold text-zinc-500">
                shadow-pixel (3px 3px 0 #18181B)
              </span>
              <p className="text-sm font-semibold text-zinc-900">
                Elevação de Cards, Painéis e Modais
              </p>
              <p className="text-xs text-zinc-600">
                Cria separação clara sobre o fundo pontilhado #F8F8F5 sem usar
                blur genérico.
              </p>
            </div>

            <div className="flex flex-col gap-2 rounded-xl border-2 border-zinc-900 bg-white p-5 shadow-pixel-brand">
              <span className="font-mono text-xs font-bold text-zinc-500">
                shadow-pixel-brand (3px 3px 0 #FFCE09)
              </span>
              <p className="text-sm font-semibold text-zinc-900">
                Destaque Especial (Card da Prova Final)
              </p>
              <p className="text-xs text-zinc-600">
                Usado para sinalizar a avaliação oficial liberada no dashboard
                do aluno.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Official SVG Assets & Pixel-Art Icon Library */}
        <section id="assets" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              3. Assets Vetoriais Oficiais &amp; Biblioteca de Ícones Pixel-Art
            </h2>
            <p className="text-sm text-zinc-600">
              Ilustrações oficiais em public/assets/ acompanhadas pela família
              de ícones de interface em pixel-art 24×24 (src/components/ui/pixel-icons.tsx).
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {OFFICIAL_ASSETS.map((asset) => (
              <Card
                key={asset.name}
                className={asset.wide ? "md:col-span-2" : "col-span-1"}
              >
                <CardContent className="flex flex-col gap-4 p-5">
                  <div className="flex h-32 items-center justify-center rounded-lg border-2 border-zinc-900 bg-[#F8F8F5] bg-grid-pattern p-4">
                    <Image
                      src={asset.path}
                      alt={asset.name}
                      width={asset.wide ? 260 : 88}
                      height={88}
                      className="max-h-20 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-zinc-950">
                        {asset.name}
                      </span>
                      <Badge variant="outline">{asset.dimensions}</Badge>
                    </div>
                    <p className="text-xs text-zinc-600">{asset.usage}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pixel-Art Icons Grid */}
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle>
                    Protocolo de Ícones ({pack === "pixel" ? "Pixel-Art 24×24" : "Lucide Icons"})
                  </CardTitle>
                  <CardDescription>
                    Adapter em src/components/ui/icons.tsx — alterne abaixo em
                    tempo real entre os provedores do protocolo sem mudar os componentes.
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant={pack === "pixel" ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setPack("pixel")}
                  >
                    Pack: Pixel-Art (Padrão)
                  </Button>
                  <Button
                    variant={pack === "lucide" ? "primary" : "outline"}
                    size="sm"
                    onClick={() => setPack("lucide")}
                  >
                    Pack: Lucide
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7">
                {PIXEL_ICON_LIST.map(({ name, label }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-zinc-900 bg-[#F8F8F5] p-3 text-center transition-colors hover:bg-[#FFF7CC]"
                  >
                    <div className="flex size-10 items-center justify-center rounded-lg border-2 border-zinc-900 bg-white shadow-pixel-sm">
                      <AppIcon name={name} className="size-5 text-zinc-950" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-zinc-900">
                        {label}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        name=&quot;{name}&quot;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 4. Actions: Buttons & Badges */}
        <section id="actions" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              4. Ações: Botões e Badges (com Ícones Pixel-Art)
            </h2>
            <p className="text-sm text-zinc-600">
              Variantes por hierarquia de ação, tamanhos e indicadores de status
              de correção automática.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Variantes de Button</CardTitle>
                <CardDescription>
                  Ordem de prioridade: primary (#FFCE09), secondary (escuro),
                  outline, ghost e danger.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary">Submeter Questão</Button>
                  <Button variant="secondary">Executar Código</Button>
                  <Button variant="outline">Duplicar Tarefa</Button>
                  <Button variant="ghost">Cancelar</Button>
                  <Button variant="danger">Encerrar Prova</Button>
                </div>

                <div className="flex flex-col gap-2 border-t border-zinc-200 pt-4">
                  <span className="text-xs font-bold text-zinc-600">
                    Escada de Tamanhos (sm · md · lg · icon) e Estado Desabilitado
                  </span>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary" size="sm">
                      <PixelPlay className="size-3.5" />
                      <span>Testar Exemplo (sm)</span>
                    </Button>
                    <Button variant="primary" size="md">
                      <PixelPlus className="size-4" />
                      <span>Nova Turma (md)</span>
                    </Button>
                    <Button variant="primary" size="lg">
                      <PixelSparkles className="size-4" />
                      <span>Iniciar Prova Final (lg)</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      aria-label="Exportar CSV"
                    >
                      <PixelDownload className="size-4" />
                    </Button>
                    <Button variant="primary" disabled>
                      Submissão Bloqueada
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Variantes de Badge</CardTitle>
                <CardDescription>
                  Usadas para identificar perfil de acesso, tipo de questão e
                  resultado de execução dos casos de teste.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Badge variant="brand">Coordenador</Badge>
                  <Badge variant="default">Semana 01</Badge>
                  <Badge variant="outline">STDIN / STDOUT</Badge>
                  <Badge variant="success">
                    <PixelCheck className="size-3.5" />
                    <span>Passou (4/4 testes)</span>
                  </Badge>
                  <Badge variant="warning">Parcial (2/4 testes)</Badge>
                  <Badge variant="danger">
                    <PixelAlert className="size-3.5" />
                    <span>Erro de Sintaxe (Linha 4)</span>
                  </Badge>
                </div>

                <div className="rounded-lg border-2 border-zinc-900 bg-zinc-50 p-4 text-xs text-zinc-700">
                  <p className="font-bold text-zinc-900">
                    Contexto Real — Barra de Status da Questão:
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 rounded-md border border-zinc-300 bg-white px-3 py-2">
                    <div className="flex items-center gap-2">
                      <PixelTerminal className="size-4 text-zinc-900" />
                      <span className="font-semibold text-zinc-900">
                        Questão 02 · Soma de Dois Números
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">20 pts</Badge>
                      <Badge variant="success">
                        <PixelCheck className="size-3" />
                        <span>Aprovado</span>
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 5. Inputs & Forms */}
        <section id="inputs" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              5. Formulários e Controles de Entrada
            </h2>
            <p className="text-sm text-zinc-600">
              Composição com FieldGroup, Field, FieldLabel, Input e Textarea com
              foco em amarelo #FFCE09.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                Exemplo de Formulário: Cadastro de Turma e Entrada Personalizada
              </CardTitle>
              <CardDescription>
                Campos com bordas de 2px e anel de foco visível.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-2">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="ds-cohort-name">
                      Nome da Turma
                    </FieldLabel>
                    <Input
                      id="ds-cohort-name"
                      defaultValue="Byte-a-Byte 2026.2"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="ds-student-email">
                      E-mail do Aluno (Estado Padrão)
                    </FieldLabel>
                    <Input
                      id="ds-student-email"
                      placeholder="ana@aluno.dev"
                    />
                  </Field>
                  <Field>
                    <FieldLabel htmlFor="ds-disabled">
                      Código da Turma (Desabilitado)
                    </FieldLabel>
                    <Input
                      id="ds-disabled"
                      defaultValue="BAB-2026-2"
                      disabled
                    />
                  </Field>
                </FieldGroup>

                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="ds-custom-stdin">
                      Entrada Personalizada (stdin para teste no Pyodide)
                    </FieldLabel>
                    <Textarea
                      id="ds-custom-stdin"
                      className="font-mono text-xs"
                      defaultValue={"15\n27"}
                    />
                  </Field>
                  <div className="flex items-center justify-end gap-2 pt-1">
                    <Button variant="outline" size="sm">
                      Limpar Entrada
                    </Button>
                    <Button variant="primary" size="sm">
                      <PixelPlay className="size-3.5" />
                      <span>Executar com Entrada</span>
                    </Button>
                  </div>
                </FieldGroup>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 6. Compositions: Cards, Modal & Empty States */}
        <section id="compositions" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              6. Composições: Cards, Modal e Estados Vazios (EmptyState)
            </h2>
            <p className="text-sm text-zinc-600">
              Demonstração dos estados vazios ilustrados com os SVGs oficiais e
              diálogo modal acessível.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <EmptyState
              illustration="folder-cursor"
              title="Nenhuma tarefa publicada nesta semana"
              description="Crie uma nova lista semanal ou duplique as atividades de uma turma anterior."
              action={
                <Button variant="primary" size="sm">
                  <PixelPlus className="size-3.5" />
                  <span>Criar Tarefa Semanal</span>
                </Button>
              }
            />

            <EmptyState
              illustration="computer"
              title="Pronto para executar seu código Python"
              description="Clique em Executar Código para testar sua solução nos casos de exemplo diretamente no navegador."
              action={
                <Button variant="secondary" size="sm">
                  <PixelPlay className="size-3.5" />
                  <span>Executar Código</span>
                </Button>
              }
            />

            <Card className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="brand">Componente Modal</Badge>
                  <Image
                    src="/assets/cursor.svg"
                    alt="Cursor"
                    width={24}
                    height={24}
                    className="h-6 w-auto"
                  />
                </div>
                <CardTitle>Diálogo Modal Interativo</CardTitle>
                <CardDescription>
                  Suporta fechamento por tecla ESC, clique no backdrop e foco
                  nos controles internos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-zinc-600">
                  Utilizado para criação de turmas, importação de alunos por CSV,
                  inspeção de código submetido e confirmação de entrega da
                  Prova Final.
                </p>
              </CardContent>
              <CardFooter>
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => setModalOpen(true)}
                >
                  Abrir Modal de Demonstração
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* 7. Do and Don't */}
        <section id="do-dont" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              7. Diretrizes de Uso (Do &amp; Don&apos;t)
            </h2>
            <p className="text-sm text-zinc-600">
              Regras visuais para manter a consistência em todas as telas da
              plataforma.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card variant="success">
              <CardHeader>
                <Badge variant="success" className="w-fit">
                  <PixelCheck className="size-3.5" />
                  <span>DO · Recomendado</span>
                </Badge>
                <CardTitle>
                  Uma única ação primária (#FFCE09) por grupo de controles
                </CardTitle>
                <CardDescription>
                  Combine o botão primário amarelo com botões secundários ou
                  outline para deixar clara a ação principal da tela.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-3">
                <Button variant="outline">
                  <PixelPlay className="size-4" />
                  <span>Executar nos Exemplos</span>
                </Button>
                <Button variant="primary">
                  <PixelCheck className="size-4" />
                  <span>Submeter Resposta Final</span>
                </Button>
              </CardContent>
            </Card>

            <Card variant="danger">
              <CardHeader>
                <Badge variant="danger" className="w-fit">
                  <PixelClose className="size-3.5" />
                  <span>DON&apos;T · Evitar</span>
                </Badge>
                <CardTitle>
                  Múltiplos botões primários amarelos lado a lado ou texto claro
                  sobre #FFCE09
                </CardTitle>
                <CardDescription>
                  Nunca use texto branco sobre o fundo #FFCE09; use sempre
                  text-zinc-950 para garantir contraste 14.1:1.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap items-center gap-3">
                <Button variant="primary">Executar nos Exemplos</Button>
                <Button variant="primary">Submeter Resposta Final</Button>
                <Button variant="primary">
                  <PixelTrash className="size-4" />
                  <span>Resetar Código</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* 8. Motor Python 3 (Pyodide Web Worker) */}
        <section id="pyodide" className="flex flex-col gap-6 scroll-mt-28">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-extrabold text-zinc-950">
              8. Motor Python 3 no Navegador (Pyodide Worker)
            </h2>
            <p className="text-sm text-zinc-600">
              Ambiente WebAssembly isolado em Web Worker com suporte a STDIN/STDOUT,
              modo Função, tracebacks em português e timeout de 5s contra loops infinitos.
            </p>
          </div>
          <PyodideSandbox />
        </section>
      </main>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirmar Entrega da Prova Final"
        description="Ao confirmar a entrega, suas respostas serão avaliadas nos casos de teste ocultos e a tentativa será encerrada."
      >
        <div className="flex flex-col gap-4">
          <div className="rounded-lg border-2 border-zinc-900 bg-brand-soft p-3.5 text-xs text-zinc-900">
            <strong>Resumo da sua tentativa:</strong> 4 de 4 questões
            preenchidas · Tempo restante: <span className="font-mono">42:18</span>
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Revisar Questões
            </Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              <PixelCheck className="size-4" />
              <span>Entregar Prova Definitivamente</span>
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
