# Byte-a-Byte — Plataforma Integrada de Ensino de Programação

Plataforma unificada do projeto **Byte-a-Byte** sediado no **Instituto de Informática da UFRGS (INF-UFRGS)**, combinando a presença institucional com o ambiente de aprendizagem e gestão acadêmica.

---

## 📌 Visão Geral

O **Byte-a-Byte** tem como missão democratizar o ensino introdutório de programação em Python. Este repositório centraliza o ecossistema digital do projeto, unindo:

1. **Portal Institucional**: Apresentação pública do projeto, grade de conteúdos, FAQ e inscrições.
2. **Ambiente do Aluno**: Resolução de tarefas semanais formativas (sem nota) e realização da prova final somativa (com nota), incluindo questões objetivas e exercícios práticos com avaliador de código Python no navegador.
3. **Escala e Registro de Monitorias**: Calendário visual de atendimento e controle simplificado das sessões de monitoria realizadas no Discord.
4. **Frequência em Aulas**: Registro rápido de presença nas aulas para acompanhamento de assiduidade.
5. **Gestão Pedagógica**: Painel do coordenador para gerenciamento de turmas, importação de alunos via lista/CSV e consolidação do boletim semestral.

---

## 📚 Documentação do Projeto

Para conferir o detalhamento completo dos requisitos, papéis, módulos e roadmap, consulte:

👉 **[PROJETO.md](./PROJETO.md)** — *Proposta, Arquitetura, Módulos, Roadmap e Pauta de Infraestrutura.*

---

## 👥 Perfis de Acesso

* **Coordenador**: Administra a turma, gerencia a escala de monitores, realiza a chamada das aulas, cria listas de exercícios/prova e exporta o boletim final.
* **Monitor**: Acessa sua escala de horários, atende os alunos no Discord e registra a frequência dos atendimentos (ou formaliza plantão sem comparecimento) na plataforma.
* **Aluno**: Consulta o cronograma, visualiza a escala de monitorias, resolve tarefas semanais com feedback instantâneo, confere seu extrato de presenças e realiza a prova final.

---

## 🗺️ Roadmap Resumido

| Fase | Foco | Entregáveis |
| :--- | :--- | :--- |
| **Fase 1** | Identidade & Fundação | Nova landing page institucional, autenticação unificada e gestão de turmas/alunos. |
| **Fase 2** | Escala & Frequência | Gestão de monitores, calendário de horários no Discord e chamadas de aula/monitoria. |
| **Fase 3** | Prática Formativa | Tarefas semanais no navegador com avaliador de código Python e questões objetivas. |
| **Fase 4** | Avaliação & Fechamento | Módulo de Prova Final cronometrada, boletim consolidado e exportação de dados em CSV. |

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- **Node.js**: v20+
- **npm**: v10+

### Instalação e Execução
```bash
# 1. Instalar dependências
npm install

# 2. Iniciar o servidor de desenvolvimento
npm run dev
```

Acesse no seu navegador:
* **Portal / Landing Page**: [http://localhost:3000](http://localhost:3000)
* **Design System Interativo**: [http://localhost:3000/design-system](http://localhost:3000/design-system)

### Scripts Disponíveis
* `npm run dev`: Inicia o servidor Next.js em modo desenvolvimento.
* `npm run build`: Cria o build de produção otimizado.
* `npm run start`: Inicia o servidor de produção após o build.
* `npm run typecheck`: Executa a checagem estática de tipos com o compilador TypeScript.
* `npm run lint`: Executa a verificação do ESLint.

---

## 🏛️ Realização

* **Projeto Byte-a-Byte** — [Instituto de Informática (INF) / UFRGS](https://www.inf.ufrgs.br)
* Site atual: [inf.ufrgs.br/byte-a-byte](https://www.inf.ufrgs.br/byte-a-byte/)
