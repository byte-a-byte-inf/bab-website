import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F5] bg-grid-pattern">
      <Navbar
        rightSlot={
          <div className="flex items-center gap-2.5">
            <Link href="/design-system">
              <Button variant="ghost" size="sm">
                Design System
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="primary" size="sm">
                Entrar na Plataforma
              </Button>
            </Link>
          </div>
        }
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-14 px-4 py-12 sm:px-6 lg:py-16">
        {/* Hero Split */}
        <section className="grid items-center gap-10 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <Badge variant="brand" className="px-3 py-1 text-xs">
              Curso Introdutório de Python
            </Badge>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.4rem]">
              Aprenda a programar em Python escrevendo código de verdade.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
              Resolva as listas semanais da sua turma direto no navegador, teste
              seu código com entradas personalizadas sem instalar nada e realize
              a avaliação prática com feedback imediato.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/login">
                <Button variant="primary" size="lg">
                  Acessar minha Turma
                </Button>
              </Link>
              <Link href="/coordenador">
                <Button variant="outline" size="lg">
                  Painel do Coordenador
                </Button>
              </Link>
            </div>
          </div>

          {/* Interactive-style Python Window */}
          <div className="lg:col-span-5">
            <Card className="overflow-hidden bg-white">
              <div className="flex items-center justify-between border-b-2 border-zinc-900 bg-brand px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="size-3 rounded-full border border-zinc-900 bg-white" />
                  <span className="size-3 rounded-full border border-zinc-900 bg-zinc-900" />
                  <span className="ml-1 font-mono text-xs font-bold text-zinc-950">
                    semana_01_soma.py
                  </span>
                </div>
                <Image
                  src="/assets/computer.svg"
                  alt="Computador Byte-a-Byte"
                  width={28}
                  height={28}
                  className="h-6 w-auto"
                />
              </div>

              <CardContent className="flex flex-col gap-4 p-5">
                <pre className="overflow-x-auto rounded-lg border-2 border-zinc-900 bg-zinc-50 p-4 font-mono text-xs leading-relaxed text-zinc-900 sm:text-sm">
                  <code>{`# Leia dois números e imprima a soma
a = int(input())
b = int(input())

resultado = a + b
print(f"Soma = {resultado}")`}</code>
                </pre>

                <div className="flex flex-col gap-2 rounded-lg border-2 border-zinc-900 bg-brand-soft p-3.5 font-mono text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-zinc-900">
                      Caso de Teste #1 (Visível)
                    </span>
                    <Badge variant="success">Passou (4/4)</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 text-zinc-700">
                    <div className="rounded border border-zinc-300 bg-white px-2.5 py-1.5">
                      <span className="block text-[10px] font-semibold text-zinc-500">
                        Entrada (stdin)
                      </span>
                      <span>12, 30</span>
                    </div>
                    <div className="rounded border border-zinc-300 bg-white px-2.5 py-1.5">
                      <span className="block text-[10px] font-semibold text-zinc-500">
                        Saída (stdout)
                      </span>
                      <span className="font-bold text-emerald-800">
                        Soma = 42
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Feature Pillars with Official SVGs */}
        <section className="grid gap-6 md:grid-cols-3">
          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="mb-2 flex size-14 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white p-2.5 shadow-pixel-sm">
                <Image
                  src="/assets/folder+cursor.svg"
                  alt="Tarefas Semanais"
                  width={44}
                  height={44}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <CardTitle>Tarefas Semanais</CardTitle>
              <CardDescription>
                Listas organizadas por semana com questões de múltipla escolha e
                desafios de código Python com tentativas livres dentro do prazo.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="mb-2 flex size-14 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white p-2.5 shadow-pixel-sm">
                <Image
                  src="/assets/computer.svg"
                  alt="Execução Python no Navegador"
                  width={44}
                  height={44}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <CardTitle>Python Direto no Navegador</CardTitle>
              <CardDescription>
                Motor Pyodide (WebAssembly) integrado ao editor para rodar
                código instantaneamente com suporte a input(), print() e funções.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="flex flex-col justify-between">
            <CardHeader>
              <div className="mb-2 flex size-14 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white p-2.5 shadow-pixel-sm">
                <Image
                  src="/assets/folder.svg"
                  alt="Prova Prática e Gradebook"
                  width={44}
                  height={44}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <CardTitle>Prova Prática e Relatórios</CardTitle>
              <CardDescription>
                Avaliação final liberada na data da turma com cronômetro,
                correção em casos de teste ocultos e exportação de notas em CSV.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>
      </main>

      <footer className="border-t-2 border-zinc-900 bg-white py-5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-zinc-600 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2.5">
            <Image
              src="/assets/logo-onlyname.svg"
              alt="Byte-a-Byte"
              width={110}
              height={24}
              className="h-5 w-auto object-contain"
            />
            <span>— Introdução à Programação em Python</span>
          </div>
          <span className="font-mono text-zinc-500">
            Turma demonstrativa ativa: BAB-2026-2
          </span>
        </div>
      </footer>
    </div>
  );
}
