# Lacrei Saúde

Aplicação web desenvolvida como parte do desafio técnico voluntário da **Lacrei Saúde**, com foco na construção de uma experiência digital acessível, responsiva e inclusiva.

O projeto apresenta uma interface institucional e uma experiência de busca de profissionais de saúde, utilizando o Marsha Design System como referência visual.

## 🔗 Links do projeto

- **Aplicação publicada:** https://lacrei-saude-tawny.vercel.app/
- **Repositório GitHub:** https://github.com/jsales25/lacrei-saude

## ✨ Funcionalidades

- **Página inicial:** apresentação da plataforma e acesso à busca de profissionais.
- **Busca de profissionais:** interface de pesquisa, filtros e listagem de profissionais.
- **Carregamento assíncrono:** serviço mockado para simular a consulta e o carregamento de profissionais.
- **Tratamento de erros:** mensagens amigáveis e opção de tentar novamente em caso de falha no carregamento.
- **Quem Somos:** página institucional com informações sobre a proposta da Lacrei Saúde.
- **Navegação responsiva:** cabeçalhos e rodapés adaptados para diferentes tamanhos de tela.
- **Componentes reutilizáveis:** elementos de interface desenvolvidos para manter consistência visual.
- **Acessibilidade:** HTML semântico, navegação por teclado, indicadores de foco, identificação acessível de elementos interativos e atenção à legibilidade.

## 🛠️ Tecnologias utilizadas

- **Next.js 16:** framework React com App Router e recursos de renderização estática.
- **React 19:** biblioteca para construção de interfaces.
- **TypeScript:** tipagem estática e maior segurança durante o desenvolvimento.
- **Styled Components:** estilização baseada em componentes e integração com o tema visual.
- **Vitest:** execução de testes automatizados.
- **React Testing Library:** testes de componentes e interações.
- **ESLint:** análise estática e padronização do código.
- **Marsha Design System:** referência visual para a interface.

## 🎨 Decisões visuais e técnicas

### Design System

O Marsha Design System foi utilizado como referência para a construção da identidade visual da aplicação.

As principais decisões incluem:

- Organização de cores em tokens semânticos para facilitar manutenção e consistência.
- Reutilização de tokens tipográficos, espaçamentos e bordas.
- Padronização dos cabeçalhos e rodapés entre as páginas.
- Utilização de componentes reutilizáveis para reduzir duplicação de estilos.

### Responsividade

A interface foi desenvolvida considerando diferentes tamanhos de tela, com abordagem mobile-first.

Os componentes possuem ajustes específicos de layout conforme suas necessidades, preservando a experiência em dispositivos móveis e desktop.

### Acessibilidade

Foram consideradas práticas como:

- Uso de elementos HTML semânticos.
- Navegação por teclado.
- Indicadores visíveis de foco.
- Identificação acessível de elementos interativos.
- Atenção ao contraste e à legibilidade.

### Arquitetura e qualidade

A utilização de Next.js com App Router organiza as páginas e permite aproveitar a geração estática de conteúdo.

O TypeScript contribui para a segurança de tipos, enquanto Styled Components permite encapsular estilos e consumir os tokens do tema.

Vitest e React Testing Library foram utilizados para validar os componentes e seus comportamentos, incluindo os estados de carregamento, tratamento de erros e recuperação após falhas.

### Mock de dados

A página de busca utiliza dados fictícios de profissionais armazenados localmente em um arquivo JSON (`src/app/data/professionals.json`), disponibilizados por meio de um serviço assíncrono (`src/app/services/professionals.ts`).

A implementação simula o comportamento de uma consulta a uma API, sem depender de um backend ou serviço externo.

O fluxo contempla:

- Carregamento assíncrono dos profissionais.
- Indicador visual durante o carregamento.
- Tratamento de erros com mensagem amigável.
- Opção de tentar novamente após uma falha.
- Aplicação dos filtros sobre os dados carregados.

Essa abordagem permite demonstrar o comportamento da interface em cenários de sucesso e falha, mantendo os dados desacoplados dos componentes visuais.

## 📁 Estrutura do projeto

```text
lacrei-saude/
├── docs/
│   └── evidence/
│       ├── lighthouse/
│       │   ├── lacrei-saude-analise-pagina-inicial.html
│       │   ├── lacrei-saude-analise-pagina-buscar.html
│       │   └── lacrei-saude-analise-pagina-quem-somos.html
│       └── tests/
│           └── testes-automatizados.png
├── public/
│   ├── images/
│   │   ├── down-arrow-icon.png
│   │   ├── estetoscopio-bandeira-desktop.png
│   │   ├── estetoscopio-bandeira-mobile.png
│   │   ├── help-icon.png
│   │   ├── pessoa-arco-iris-rosto.png
│   │   ├── quit-icon.png
│   │   └── up-arrow-icon.png
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── src/
│   └── app/
│       ├── components/
│       │   ├── Button/
│       │   │   ├── index.tsx
│       │   │   └── Button.test.tsx
│       │   ├── Footer/
│       │   │   ├── index.tsx
│       │   │   ├── Footer.test.tsx
│       │   │   └── BackToTop/
│       │   │       └── index.tsx
│       │   ├── Header/
│       │   │   ├── index.tsx
│       │   │   └── Header.test.tsx
│       │   ├── Hero/
│       │   │   └── index.tsx
│       │   ├── ProfessionalCard/
│       │   │   └── index.tsx
│       │   ├── ProfessionalList/
│       │   │   ├── index.tsx
│       │   │   └── ProfessionalList.test.tsx
│       │   ├── SearchFilters/
│       │   │   ├── index.tsx
│       │   │   └── SearchFilters.test.tsx
│       │   ├── SearchHeader/
│       │   │   └── index.tsx
│       │   └── SearchPageContent/
│       │       ├── index.tsx
│       │       └── SearchPageContent.test.tsx
│       ├── data/
│       │   ├── professionals.json
│       │   └── professionals.ts
│       ├── lib/
│       │   └── registry.tsx
│       ├── services/
│       │   └── professionals.ts
│       ├── styles/
│       │   ├── GlobalStyle.ts
│       │   ├── styled.d.ts
│       │   └── theme.ts
│       ├── buscar/
│       │   └── page.tsx
│       ├── quem-somos/
│       │   └── page.tsx
│       ├── favicon.ico
│       ├── globals.css
│       ├── layout.tsx
│       ├── page.module.css
│       ├── page.tsx
│       └── providers.tsx
├── AGENTS.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
├── README.md
├── tsconfig.json
├── tsconfig.tsbuildinfo
├── vitest.config.ts
└── vitest.setup.ts
```

## 🚀 Como executar localmente

### Pré-requisitos

- Node.js
- npm
- Git

### 1. Clone o repositório

```bash
git clone https://github.com/jsales25/lacrei-saude.git
```

### 2. Entre na pasta do projeto

```bash
cd lacrei-saude
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse http://localhost:3000 no navegador.

## 🧪 Testes automatizados

O projeto utiliza **Vitest** e **React Testing Library** para validar componentes e comportamentos da interface.

### Execução dos testes

Execute todos os testes:

```bash
npm run test:run
```

Para executar em modo interativo:

```bash
npm test
```

Para gerar o relatório de cobertura:

```bash
npm run test:coverage
```

### Componentes e comportamentos testados

A suíte contempla **21 testes automatizados distribuídos em 6 arquivos de teste**, cobrindo:

- Componentes `Button`, `Header` e `Footer`.
- Filtros e listagem de profissionais.
- Carregamento dos dados.
- Aplicação dos filtros.
- Tratamento de erros e recuperação após falhas.
- Componente `SearchPageContent`.

### Resultado da execução

Os testes foram executados com o comando `npm run test:run`, apresentando os seguintes resultados:

| Indicador | Resultado |
|---|---:|
| Arquivos de teste aprovados | 6 |
| Testes aprovados | 21 |
| Testes com falha | 0 |
| Duração | 3,21 segundos |

**Resultado:** todos os 21 testes foram executados com sucesso, sem falhas.

**Evidência da execução:** [Visualizar testes-automatizados.png](docs/evidence/tests/testes-automatizados.png).

## 🔍 Qualidade e validação

Execute o ESLint:

```bash
npm run lint
```

Verifique os tipos TypeScript:

```bash
npx tsc --noEmit
```

Verifique a integridade das alterações:

```bash
git diff --check
```

## 📦 Build de produção

Para gerar a versão otimizada:

```bash
npm run build
```

Para executar localmente a versão de produção:

```bash
npm run start
```

O build de produção foi validado com sucesso, incluindo compilação, verificação de TypeScript e geração das páginas estáticas.

## Lighthouse

As páginas foram avaliadas com o Lighthouse 13.5.0 em modo **Navigation**, dispositivo **Mobile**, nas categorias Performance, Acessibilidade, Boas práticas e SEO. As análises foram realizadas em 1 de dezembro de 2026 no ambiente publicado: https://lacrei-saude-tawny.vercel.app/.

| Página | Performance | Acessibilidade | Boas práticas | SEO |
|---|---:|---:|---:|---:|
| [`/`](https://lacrei-saude-tawny.vercel.app/) | 91 | 100 | 100 | 100 |
| [`/buscar`](https://lacrei-saude-tawny.vercel.app/buscar) | 99 | 96 | 100 | 100 |
| [`/quem-somos`](https://lacrei-saude-tawny.vercel.app/quem-somos) | 100 | 100 | 100 | 100 |

### Métricas de desempenho

| Página | FCP | LCP | TBT | CLS | Speed Index |
|---|---:|---:|---:|---:|---:|
| `/` | 0.9 s | 3.1 s | 180 ms | 0 | 1.0 s |
| `/buscar` | 0.9 s | 2.2 s | 40 ms | 0 | 0.9 s |
| `/quem-somos` | 0.9 s | 1.3 s | 20 ms | 0 | 1.4 s |

As três páginas atingiram os limites solicitados para Performance (80 ou mais) e Acessibilidade (90 ou mais). A auditoria de contraste de cores (`color-contrast`) foi aprovada nas páginas inicial e Quem somos, mas identificou uma ocorrência na página Buscar. A pontuação geral de acessibilidade dessa página foi 96; a ocorrência deve ser avaliada separadamente, sem interpretar a pontuação como aprovação de todos os critérios.

Relatórios HTML completos: [`docs/evidence/lighthouse/`](docs/evidence/lighthouse/).

### Como visualizar os relatórios

Os relatórios completos do Lighthouse estão disponíveis em `docs/evidence/lighthouse/`.

Para visualizá-los, abra o arquivo HTML desejado diretamente em um navegador (Google Chrome, por exemplo). Não é necessário instalar ferramentas adicionais.

## Screen Reader Smoke Test

Foi realizado um teste manual básico de acessibilidade utilizando o **Narrador do Windows 11**, com o Google Chrome, em 01/12/2026.

### Páginas testadas

| Página | Resultado |
|---|---|
| `/` — Página inicial | Navegação, links, regiões semânticas e conteúdo anunciados corretamente. |
| `/buscar` — Busca de profissionais | Campos de busca, filtros, botões, links e informações dos profissionais anunciados corretamente. |
| `/quem-somos` — Quem Somos | Conteúdo institucional, títulos, links e botões anunciados corretamente. |

### Verificações realizadas

- Identificação das regiões de navegação principal e rodapé.
- Anúncio dos nomes e funções de links e botões.
- Navegação pelos elementos interativos utilizando a tecla `Tab`.
- Ativação de links utilizando a tecla `Enter`.
- Leitura contínua do conteúdo das páginas.
- Identificação dos campos de busca e filtros.
- Leitura dos cards e informações dos profissionais.

### Resultado

O teste confirmou que o Narrador conseguiu interpretar e anunciar os principais conteúdos e elementos interativos das três páginas avaliadas.

**Observação:** este procedimento corresponde a um teste manual básico (*smoke test*) com leitor de tela e não representa uma auditoria completa de conformidade com as diretrizes WCAG.

## 🌐 Deploy — Vercel

A aplicação está publicada na [Vercel](https://lacrei-saude-tawny.vercel.app/), com integração ao repositório GitHub.

**Aplicação publicada:** https://lacrei-saude-tawny.vercel.app/

### Configuração inicial

1. Acesse a Vercel e entre com sua conta.
2. Selecione **Add New Project**.
3. Importe o repositório `jsales25/lacrei-saude`.
4. Confirme a configuração do framework Next.js.
5. Verifique a branch de produção (`main`).
6. Clique em **Deploy**.

A Vercel identifica o Next.js e executa o processo de build e publicação.

### Fluxo de deploy

- **Production:** atualizações enviadas à branch `main` podem gerar automaticamente uma nova versão de produção.
- **Preview:** alterações enviadas a outras branches podem gerar URLs de preview para validação antes da publicação.
- **Production URL:** endereço público utilizado para acessar a aplicação publicada.

## ↩️ Estratégia de rollback

O projeto utiliza o GitHub integrado à Vercel, permitindo recuperar versões anteriores em caso de problemas após uma publicação.

### 1. Rollback pela Vercel

Em caso de falha em produção:

1. Acesse o painel da Vercel.
2. Selecione o projeto Lacrei Saúde.
3. Acesse a seção **Deployments**.
4. Localize uma versão anterior que tenha sido publicada corretamente.
5. Abra o menu de opções do deployment e selecione **Instant Rollback**, quando disponível.
6. Confirme a operação e verifique se a versão anterior voltou a ser servida.

A Vercel permite restaurar uma implantação anterior sem executar um novo build.

**Observação:** no plano Hobby, o Instant Rollback permite retornar somente à implantação de produção imediatamente anterior. Após o rollback, a atribuição automática dos domínios de produção fica desativada. Para retomar os deploys automáticos, utilize a opção **Undo Rollback** no painel ou promova uma implantação adequada.

### 2. Rollback pelo Git

Como alternativa, é possível reverter um commit problemático sem apagar o histórico:

```bash
git revert <hash-do-commit>
git push
```

A integração com a Vercel poderá gerar uma nova implantação de produção a partir da alteração revertida.

### 3. Prevenção com Preview Deployments

Antes de disponibilizar uma alteração em produção, utilize uma branch separada para gerar uma implantação de preview.

Valide a interface, responsividade e funcionamento das páginas antes de integrar as alterações à branch `main`.

Essa estratégia reduz o risco de publicar alterações que ainda não foram verificadas.

## 🎨 Referência de design

A interface foi desenvolvida tendo como referência o **Marsha Design System**, da Lacrei Saúde, buscando respeitar sua identidade visual e proporcionar uma experiência consistente, acessível e responsiva.

## 👩‍💻 Desenvolvido por

**Julia Sales**

- GitHub: [@jsales25](https://github.com/jsales25)
- LinkedIn: [Julia Sales](https://www.linkedin.com/in/julia-sales-developer/)

---

<div align="center">
  Desenvolvido com dedicação para o desafio técnico da Lacrei Saúde. 💚
</div>
