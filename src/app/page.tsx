import Image from "next/image";
import { Navbar, type NavItem } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  IconArrowRight,
  IconCheck,
  IconClock,
  IconCode,
  IconSparkles,
  IconUser,
  IconTerminal,
} from "@/components/ui/icons";

const NAV_LINKS: NavItem[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Aulas", href: "#conteudo" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Monitores", href: "#monitores" },
  { label: "Quem somos", href: "#quem-somos" },
  { label: "FAQ", href: "#faq" },
  { label: "Blog", href: "https://www.inf.ufrgs.br/byte-a-byte/blog.html", external: true },
  { label: "Design System", href: "/design-system" },
];

const FAQ_ITEMS = [
  {
    question: "O curso é gratuito?",
    answer:
      "Sim! O Byte a Byte é 100% gratuito. É um projeto realizado por alunos do Instituto de Informática da UFRGS com o objetivo de democratizar o acesso à programação.",
  },
  {
    question: "Preciso saber programar para participar?",
    answer:
      "Não! O curso começa do zero absoluto. Nosso objetivo é exatamente ser o seu primeiro contato com a programação — nenhum conhecimento técnico é necessário.",
  },
  {
    question: "Quantas aulas são?",
    answer:
      "São 3 aulas: tipos de dados (int, float, str, bool), condicionais e laços (if/else, for, while), e listas e funções. Além das aulas, há exercícios semanais e uma avaliação final.",
  },
  {
    question: "Como funciona a monitoria?",
    answer:
      "Nossos monitores estão disponíveis todos os dias da semana para tirar dúvidas sobre as aulas e os exercícios. Todos são alunos do Instituto de Informática da UFRGS.",
  },
  {
    question: "Por que Python?",
    answer:
      "Python tem uma sintaxe muito próxima da linguagem humana, o que facilita o aprendizado. É também uma das linguagens mais usadas no mundo, em áreas como ciência de dados, automação e desenvolvimento web.",
  },
  {
    question: "O objetivo é me tornar um programador profissional?",
    answer:
      "Não necessariamente! Nosso foco é o primeiro contato — mostrar que programar é acessível e abrir portas. O que você faz depois disso é por sua conta. Mas muita gente se apaixona. 🐍",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F8F8F5] text-zinc-900 selection:bg-brand selection:text-zinc-950">
      {/* Header com Navegação Oficial */}
      <Navbar
        links={NAV_LINKS}
        rightSlot={
          <a
            href="https://forms.gle/xpRqiLXWWwzMHL2f8"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="primary" size="sm" className="font-mono text-xs">
              Inscreva-se
            </Button>
          </a>
        }
      />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b-2 border-zinc-900 bg-[#F8F8F5] bg-grid-pattern py-14 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="flex flex-col items-start gap-6 lg:col-span-7">
                <Badge variant="brand" className="px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                  Curso de Extensão · INF · UFRGS
                </Badge>

                <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem]">
                  Aprenda a programar do zero!
                </h1>

                <p className="max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
                  Queremos desmitificar a tecnologia e mostrar que qualquer pessoa pode
                  programar com a base certa.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="https://forms.gle/xpRqiLXWWwzMHL2f8"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="primary" size="lg" className="gap-2">
                      <span>Quero participar</span>
                      <IconArrowRight className="size-4" />
                    </Button>
                  </a>
                  <a href="#sobre">
                    <Button variant="outline" size="lg">
                      Saiba mais
                    </Button>
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-3 font-mono text-xs text-zinc-600">
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald-500" />
                    100% Online & Gratuito
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-brand" />
                    Sem pré-requisitos
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-zinc-900" />
                    Python no navegador
                  </span>
                </div>
              </div>

              {/* Terminal Hero Python */}
              <div className="lg:col-span-5">
                <Card className="overflow-hidden bg-white shadow-pixel">
                  <div className="flex items-center justify-between border-b-2 border-zinc-900 bg-brand px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="size-3 rounded-full border border-zinc-900 bg-red-400" />
                      <span className="size-3 rounded-full border border-zinc-900 bg-yellow-300" />
                      <span className="size-3 rounded-full border border-zinc-900 bg-emerald-400" />
                      <span className="ml-2 font-mono text-xs font-bold text-zinc-950">
                        byteabyte.py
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

                  <CardContent className="flex flex-col gap-4 p-5 font-mono text-xs leading-relaxed">
                    <pre
                      tabIndex={0}
                      className="overflow-x-auto rounded-lg border-2 border-zinc-900 bg-zinc-950 p-4 text-zinc-100"
                    >
                      <code>
                        <span className="text-zinc-500"># byteabyte.py</span>{"\n"}
                        <span className="text-emerald-400">nome</span> ={" "}
                        <span className="text-amber-300">&quot;Maria&quot;</span>{"\n"}
                        <span className="text-emerald-400">nota</span> ={" "}
                        <span className="text-cyan-400">9.5</span>{"\n\n"}
                        <span className="text-purple-400">if</span> nota &gt;={" "}
                        <span className="text-cyan-400">7</span>:{"\n"}
                        {"  "}
                        <span className="text-blue-400">print</span>(
                        <span className="text-amber-300">&quot;Aprovada!&quot;</span>)
                      </code>
                    </pre>

                    <div className="flex items-center justify-between rounded-lg border-2 border-zinc-900 bg-brand-soft p-3.5">
                      <div className="flex items-center gap-2 text-zinc-900 font-bold">
                        <span className="text-zinc-500">&gt;&gt;&gt;</span>
                        <span className="text-emerald-800">Aprovada!</span>
                        <span className="inline-block h-3.5 w-1.5 animate-pulse bg-zinc-900" />
                      </div>
                      <Badge variant="success">Executado</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO: // SOBRE O PROJETO */}
        <section id="sobre" className="scroll-mt-20 border-b-2 border-zinc-900 bg-brand py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col gap-4 lg:col-span-7">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                  {"// sobre o projeto"}
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                  O que é o Byte a Byte?
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-zinc-900 sm:text-lg">
                  <p>
                    O Byte a Byte é um curso de introdução à programação focado em
                    construir um primeiro contato com o código — de forma gradual,{" "}
                    <strong>byte a byte</strong>.
                  </p>
                  <p>
                    Nosso objetivo não é formar programadores completos, mas mostrar
                    que qualquer pessoa pode dar os primeiros passos nesse mundo usando{" "}
                    <strong>Python</strong>, uma das linguagens mais acessíveis do mercado.
                  </p>
                  <p className="font-medium">
                    O curso é <strong>online, gratuito</strong> e conta com{" "}
                    <strong>3 aulas</strong>, exercícios semanais, 1 avaliação final e{" "}
                    <strong>monitoria de segunda a sábado</strong>.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
                <Card className="border-2 border-zinc-900 bg-white">
                  <CardHeader className="p-5">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg border-2 border-zinc-900 bg-brand-soft">
                      <IconSparkles className="size-5 text-zinc-950" />
                    </div>
                    <CardTitle className="text-base">100% Gratuito</CardTitle>
                    <CardDescription className="text-xs text-zinc-700">
                      Iniciativa de extensão universitária sem custos e sem pegadinhas.
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="border-2 border-zinc-900 bg-white">
                  <CardHeader className="p-5">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg border-2 border-zinc-900 bg-brand-soft">
                      <IconCode className="size-5 text-zinc-950" />
                    </div>
                    <CardTitle className="text-base">Zero Pré-requisitos</CardTitle>
                    <CardDescription className="text-xs text-zinc-700">
                      Começamos do zero absoluto, sem necessidade de experiência anterior.
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="border-2 border-zinc-900 bg-white">
                  <CardHeader className="p-5">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg border-2 border-zinc-900 bg-brand-soft">
                      <IconTerminal className="size-5 text-zinc-950" />
                    </div>
                    <CardTitle className="text-base">Python Introdutório</CardTitle>
                    <CardDescription className="text-xs text-zinc-700">
                      Sintaxe intuitiva, próxima do raciocínio lógico natural e amplamente usada.
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="border-2 border-zinc-900 bg-white">
                  <CardHeader className="p-5">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-lg border-2 border-zinc-900 bg-brand-soft">
                      <IconUser className="size-5 text-zinc-950" />
                    </div>
                    <CardTitle className="text-base">Apoio Diário</CardTitle>
                    <CardDescription className="text-xs text-zinc-700">
                      Monitores dedicados da UFRGS de segunda a sábado para tirar dúvidas.
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO: // ESTRUTURA DO CURSO */}
        <section id="conteudo" className="scroll-mt-20 border-b-2 border-zinc-900 bg-[#F8F8F5] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 flex flex-col gap-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-600">
                {"// estrutura do curso"}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                3 Aulas + 1 Avaliação
              </h2>
              <p className="max-w-2xl text-base text-zinc-700 sm:text-lg">
                Cada aula cobre um bloco essencial da programação. Sem pressa, sem pular etapas.
              </p>
            </div>

            {/* As 3 Aulas */}
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="flex flex-col justify-between border-2 border-zinc-900 bg-white shadow-pixel transition-transform hover:-translate-y-1">
                <CardHeader>
                  <Badge variant="brand" className="w-fit font-mono text-[10px] font-bold">
                    AULA 01
                  </Badge>
                  <CardTitle className="pt-2 text-xl">Tipos de Dados</CardTitle>
                  <CardDescription className="text-sm text-zinc-600">
                    Inteiros, decimais, textos e booleanos. Aprenda como o Python
                    representa e armazena informação na memória.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["int", "float", "str", "bool"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-zinc-900 bg-zinc-950 px-2 py-0.5 font-mono text-xs font-semibold text-amber-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="flex flex-col justify-between border-2 border-zinc-900 bg-white shadow-pixel transition-transform hover:-translate-y-1">
                <CardHeader>
                  <Badge variant="brand" className="w-fit font-mono text-[10px] font-bold">
                    AULA 02
                  </Badge>
                  <CardTitle className="pt-2 text-xl">Condicionais e Laços</CardTitle>
                  <CardDescription className="text-sm text-zinc-600">
                    Ensine o computador a tomar decisões e a repetir tarefas. O
                    coração da lógica de programação.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["if / else", "for", "while"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-zinc-900 bg-zinc-950 px-2 py-0.5 font-mono text-xs font-semibold text-cyan-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="flex flex-col justify-between border-2 border-zinc-900 bg-white shadow-pixel transition-transform hover:-translate-y-1">
                <CardHeader>
                  <Badge variant="brand" className="w-fit font-mono text-[10px] font-bold">
                    AULA 03
                  </Badge>
                  <CardTitle className="pt-2 text-xl">Listas e Funções</CardTitle>
                  <CardDescription className="text-sm text-zinc-600">
                    Organize coleções de dados e crie blocos de código
                    reutilizáveis para resolver problemas maiores.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["list", "def", "return"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-zinc-900 bg-zinc-950 px-2 py-0.5 font-mono text-xs font-semibold text-emerald-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Prática Semanal e Avaliação Final */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Card className="border-2 border-zinc-900 bg-brand-soft">
                <CardHeader>
                  <div className="mb-2 flex size-12 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white p-2 shadow-pixel-sm">
                    <Image
                      src="/assets/folder+cursor.svg"
                      alt="Exercícios Semanais"
                      width={36}
                      height={36}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <CardTitle className="text-lg">Exercícios Semanais</CardTitle>
                  <CardDescription className="text-sm text-zinc-800">
                    Pratique entre as aulas com listas de exercícios de fixação.
                    Os monitores estão disponíveis para ajudar de segunda a sábado.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2 border-zinc-900 bg-brand-soft">
                <CardHeader>
                  <div className="mb-2 flex size-12 items-center justify-center rounded-xl border-2 border-zinc-900 bg-white p-2 shadow-pixel-sm">
                    <Image
                      src="/assets/folder.svg"
                      alt="Avaliação Final"
                      width={36}
                      height={36}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <CardTitle className="text-lg">Avaliação Final</CardTitle>
                  <CardDescription className="text-sm text-zinc-800">
                    Uma avaliação ao final do curso para consolidar tudo que você
                    aprendeu. É o seu momento de mostrar o quanto evoluiu.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* SEÇÃO: // COMO FUNCIONA */}
        <section id="como-funciona" className="scroll-mt-20 border-b-2 border-zinc-900 bg-[#18181B] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-12 flex flex-col gap-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                {"// como funciona"}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Do zero ao código
              </h2>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Inscreva-se gratuitamente",
                  desc: "Preencha o formulário de inscrição. O curso é online, aberto a qualquer pessoa, sem custo e sem pré-requisitos.",
                },
                {
                  step: "02",
                  title: "Assista às 3 aulas",
                  desc: "Três aulas cobrindo tipos de dados, condicionais e laços, e listas e funções — progressivas e direto ao ponto.",
                },
                {
                  step: "03",
                  title: "Resolva os exercícios semanais",
                  desc: "Pratique o que aprendeu. Nossos monitores estão disponíveis de segunda a sábado para tirar dúvidas.",
                },
                {
                  step: "04",
                  title: "Faça a avaliação final",
                  desc: "Demonstre o que você aprendeu e conclua o seu primeiro contato com a programação.",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex flex-col justify-between rounded-xl border-2 border-zinc-700 bg-zinc-900 p-6 shadow-pixel"
                >
                  <div>
                    <span className="font-mono text-3xl font-extrabold text-brand">
                      {item.step}
                    </span>
                    <h3 className="mt-4 text-base font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO: // SUPORTE (MONITORES) */}
        <section id="monitores" className="scroll-mt-20 border-b-2 border-zinc-900 bg-brand py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col gap-4 lg:col-span-7">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-900">
                  {"// suporte"}
                </p>
                <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                  Monitores
                </h2>
                <p className="max-w-2xl text-base leading-relaxed text-zinc-900 sm:text-lg">
                  Você não aprende sozinho. Contamos com uma equipe de monitores — todos alunos do{" "}
                  <strong>Instituto de Informática da UFRGS</strong> — disponíveis{" "}
                  <strong>todos os dias da semana</strong> para tirar dúvidas e te ajudar nos exercícios.
                </p>
              </div>

              <div className="lg:col-span-5">
                <Card className="border-2 border-zinc-900 bg-white shadow-pixel">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-lg border-2 border-zinc-900 bg-brand">
                        <IconClock className="size-5 text-zinc-950" />
                      </div>
                      <div>
                        <CardTitle className="text-base">Plantões de Segunda a Sábado</CardTitle>
                        <CardDescription className="text-xs text-zinc-600">
                          Salas de texto e voz no Discord
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 pt-0 text-xs text-zinc-700">
                    <div className="flex items-start gap-2.5">
                      <IconCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span>Resolução passo a passo de dúvidas nos exercícios práticos.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <IconCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span>Orientações com paciência e didática para quem nunca programou.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <IconCheck className="mt-0.5 size-4 shrink-0 text-emerald-600" />
                      <span>Comunidade ativa com troca de experiências entre estudantes.</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO: // QUEM ESTÁ POR TRÁS */}
        <section id="quem-somos" className="scroll-mt-20 border-b-2 border-zinc-900 bg-[#F8F8F5] py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col gap-3">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-600">
                {"// quem está por trás"}
              </p>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Quem somos?
              </h2>
            </div>

            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="space-y-4 text-base leading-relaxed text-zinc-800 lg:col-span-7">
                <p>
                  Somos alunos do <strong>Instituto de Informática da UFRGS</strong> e
                  alumni do <strong>Amanhã Tech</strong>, programa do Fundo Amanhã.
                </p>
                <p>
                  Viemos de um ambiente que valoriza tecnologia e aprendizado intenso — onde
                  entendemos que o código é uma ferramenta poderosa de transformação.
                </p>
                <p>
                  Percebemos que, para muitos, a programação parece algo inacessível. Mas
                  a verdade é que a tecnologia deveria ser uma linguagem universal.
                </p>
                <p className="font-semibold text-zinc-950">
                  Do desejo de tornar essa ferramenta acessível, nasce o <em>Byte a Byte</em>.
                </p>
              </div>

              <div className="flex flex-col gap-4 lg:col-span-5">
                <Card className="border-2 border-zinc-900 bg-white shadow-pixel-brand">
                  <CardHeader>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Realização
                    </span>
                    <CardTitle className="text-lg text-zinc-950">
                      .INF · Instituto de Informática
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-700">
                      Universidade Federal do Rio Grande do Sul
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="border-2 border-zinc-900 bg-white shadow-pixel">
                  <CardHeader>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                      Origem
                    </span>
                    <CardTitle className="text-lg text-zinc-950">
                      Amanhã Tech
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-700">
                      Programa do Fundo Amanhã · Centro de Carreiras
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO: // DÚVIDAS FREQUENTES (FAQ) */}
        <section id="faq" className="scroll-mt-20 border-b-2 border-zinc-900 bg-[#18181B] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="mb-10 text-center">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-brand">
                {"// dúvidas frequentes"}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                FAQ
              </h2>
            </div>

            {/* Accordion nativo com details name="faq" compatível com find-in-page e teclado */}
            <div className="space-y-3">
              {FAQ_ITEMS.map((faq, idx) => (
                <details
                  key={faq.question}
                  name="faq"
                  open={idx === 0}
                  className="group rounded-xl border-2 border-zinc-800 bg-zinc-900/90 transition-colors open:border-brand"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-mono text-sm font-bold text-white transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand [&::-webkit-details-marker]:hidden">
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-brand transition-transform duration-200 group-open:rotate-180"
                    >
                      ▼
                    </span>
                  </summary>
                  <div className="border-t border-zinc-800/80 px-5 pb-5 pt-3 font-sans text-sm leading-relaxed text-zinc-300">
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO: // PRÓXIMA TURMA (INSCRIÇÃO) */}
        <section id="inscricao" className="border-b-2 border-zinc-900 bg-[#F8F8F5] py-20 text-center">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-600">
              {"// próxima turma"}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
              Pronto para começar?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-zinc-700 sm:text-lg">
              As vagas são limitadas. Inscreva-se agora e dê o primeiro byte na sua jornada de programação.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://forms.gle/xpRqiLXWWwzMHL2f8"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" size="lg" className="gap-2">
                  <span>Quero participar</span>
                  <IconArrowRight className="size-4" />
                </Button>
              </a>
              <a
                href="https://instagram.com/byteabyte.inf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg">
                  Seguir no Instagram
                </Button>
              </a>
              <a href="mailto:byteabyte@inf.ufrgs.br">
                <Button variant="ghost" size="lg">
                  Fale conosco
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* FAIXA DO INSTAGRAM */}
        <div className="border-b-2 border-zinc-900 bg-brand py-6">
          <div className="mx-auto flex max-w-6xl items-center justify-center gap-3 px-4">
            <div className="flex size-9 items-center justify-center rounded-lg border-2 border-zinc-900 bg-zinc-950 text-brand shadow-pixel-sm">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </div>
            <a
              href="https://instagram.com/byteabyte.inf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm font-extrabold text-zinc-950 underline-offset-4 hover:underline"
            >
              @byteabyte.inf
            </a>
          </div>
        </div>
      </main>

      {/* FOOTER INSTITUCIONAL */}
      <footer className="bg-zinc-950 py-12 text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 font-mono text-xs sm:flex-row sm:px-6">
          <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
            <span className="text-sm font-extrabold text-white">Byte a Byte</span>
            <span className="text-zinc-400">
              Realização: Instituto de Informática · UFRGS
            </span>
            <span className="text-zinc-500">Porto Alegre, RS</span>
          </div>

          <div className="flex flex-col items-center gap-2 text-center sm:items-end sm:text-right">
            <a
              href="https://instagram.com/byteabyte.inf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand transition-colors hover:underline"
            >
              @byteabyte.inf
            </a>
            <span className="text-zinc-500">
              © 2025 · Projeto de extensão UFRGS
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
