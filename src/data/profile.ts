export const profile = {
  name: "Paulo Henrique Ferreira França",
  summary:
    "Profissional de tecnologia formado em Análise e Desenvolvimento de Sistemas, com foco em UI/UX e desenvolvimento Front-end. Em projetos práticos, conecto fluxos e protótipos no Figma a interfaces com HTML semântico, CSS3 (Flexbox e Grid), JavaScript, React e Next.js. Também trabalho com TypeScript e integração de APIs REST, priorizando responsividade, acessibilidade e clareza de uso.",
  objective:
    "Atuar como UI/UX Designer e Desenvolvedor Front-end Júnior, transformando fluxos e protótipos em interfaces responsivas, acessíveis e funcionais com HTML, CSS, JavaScript e React.",
};

export const timeline = [
  {
    year: "2024 · CONCLUÍDO",
    title: "Tecnologia em Análise e Desenvolvimento de Sistemas",
    desc: "Unifatecie · Formação concluída em 2024.",
  },
  {
    year: "MAR/2020 — ATUAL",
    title: "Coordenador IV · SSP-BA",
    desc: "Secretaria da Segurança Pública do Estado da Bahia. Gestão de almoxarifado e controle patrimonial: recebimento, armazenamento, movimentação e distribuição de materiais; rastreabilidade e reposição de estoque; Termos de Transferência e Responsabilidade; acompanhamento de equipes e processos com Excel e SIMPAS.",
  },
];

export const courses = [
  { title: "DevQuest Full Stack Web Developer", institution: "Dev em Dobro", year: "2026" },
  { title: "DevQuest 2.0 Front-end", institution: "Dev em Dobro", year: "2025" },
  { title: "Arquitetura e Programação Front-end", institution: "Faculdade Focus", year: "2025" },
  { title: "JavaScript Developer", institution: "Jornada do Dev", year: "2025" },
  { title: "Git e GitHub", institution: "Refatorando", year: "2025" },
  { title: "Programação Full Stack", institution: "Infinity School", year: "2024" },
];

export const skills = [
  {
    title: "Front-end",
    tags: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Figma",
      "HTML5",
      "CSS3",
      "Flexbox e Grid",
      "Tailwind CSS",
      "Acessibilidade Web",
      "Redux Toolkit",
      "Bootstrap",
      "Sass/SCSS",
    ],
  },
  {
    title: "Back-end & dados",
    tags: [
      "Node.js",
      "Express",
      "Python",
      "APIs REST",
      "Prisma ORM",
      "WebSocket",
      "Socket.IO",
      "PostgreSQL",
      "MySQL",
      "Supabase",
      "JWT",
    ],
  },
  { title: "Testes & qualidade", tags: ["Jest", "Cypress", "Swagger", "Zod", "React Hook Form"] },
  {
    title: "DevOps & ferramentas",
    tags: [
      "Docker",
      "Docker Compose",
      "Git & GitHub",
      "GitHub Actions",
      "Vercel",
      "Railway",
      "Render",
      "Excel",
      "Word",
      "SIMPAS",
    ],
  },
] as const;

type TechnologyName = (typeof skills)[number]["tags"][number];

export const technologyDetails: Record<TechnologyName, { purpose: string; application: string }> = {
  React: {
    purpose: "Cria interfaces a partir de componentes reutilizáveis e atualiza a tela conforme o estado.",
    application: "Em playPipoca e Nexus Games, organizei catálogo, filtros, favoritos e carrinho em componentes.",
  },
  "Next.js": {
    purpose: "Amplia o React com recursos para rotas, renderização e funcionalidades no servidor.",
    application: "No painel APS/AFM, implementei dashboards, autenticação e APIs REST com Next.js.",
  },
  TypeScript: {
    purpose: "Adiciona tipos ao JavaScript para tornar dados, componentes e mudanças mais previsíveis.",
    application: "Tipifiquei componentes, dados e integrações de API em aplicações como Nexus Games e Almoxarif.",
  },
  JavaScript: {
    purpose: "Implementa a lógica e as interações que tornam páginas e aplicações dinâmicas.",
    application: "Usei em buscas, filtros, formulários e atualização de dados em interfaces e integrações com APIs.",
  },
  Figma: {
    purpose: "Ajuda a mapear jornadas, wireframes e protótipos antes da implementação.",
    application: "Estruturei fluxos e protótipos para definir hierarquia e comportamento das interfaces antes de codificar.",
  },
  HTML5: {
    purpose: "Organiza o conteúdo da página com uma estrutura semântica compreensível.",
    application: "Estruturei títulos, navegação, formulários e regiões de conteúdo com elementos semânticos.",
  },
  CSS3: {
    purpose: "Controla a apresentação visual, os estados e a adaptação da interface a diferentes telas.",
    application: "Criei estilos responsivos para páginas, dashboards e componentes dos projetos do portfólio.",
  },
  "Flexbox e Grid": {
    purpose: "Distribuem elementos em linhas, colunas e grades que se adaptam ao espaço disponível.",
    application: "Usei para compor layouts responsivos de cards, navegação, painéis e conteúdo.",
  },
  "Tailwind CSS": {
    purpose: "Permite construir estilos usando classes utilitárias diretamente na interface.",
    application: "Apliquei em projetos React como Syntax Wear para criar layouts e ajustes responsivos.",
  },
  "Acessibilidade Web": {
    purpose: "Torna a navegação e o conteúdo utilizáveis por pessoas com diferentes necessidades.",
    application: "Cuidei de semântica, foco visível, contraste, textos acessíveis e navegação por teclado.",
  },
  "Redux Toolkit": {
    purpose: "Organiza estados compartilhados entre partes diferentes de uma aplicação React.",
    application: "No Efood, gerenciei dados compartilhados do catálogo e do carrinho durante o fluxo de compra.",
  },
  Bootstrap: {
    purpose: "Oferece uma grade responsiva e componentes prontos para acelerar interfaces web.",
    application: "Usei a grade e componentes de interface em páginas como Sabor Aroma.",
  },
  "Sass/SCSS": {
    purpose: "Estende o CSS com recursos para organizar e reutilizar regras de estilo.",
    application: "No playPipoca, organizei os estilos da interface usando Sass.",
  },
  "Node.js": {
    purpose: "Executa JavaScript no servidor para criar serviços e APIs.",
    application: "Usei para desenvolver serviços de back-end em projetos como Almoxarif e Rastreio de Encomendas.",
  },
  Express: {
    purpose: "Simplifica a criação de rotas, middlewares e APIs em aplicações Node.js.",
    application: "Implementei endpoints REST para catálogo, estoque e rastreamento em projetos full stack.",
  },
  Python: {
    purpose: "É uma linguagem versátil para lógica, automação e processamento de dados.",
    application: "Faz parte dos meus estudos e práticas; ainda não tenho um projeto publicado em Python no portfólio.",
  },
  "APIs REST": {
    purpose: "Permitem que aplicações troquem dados por endpoints HTTP com operações bem definidas.",
    application: "Conectei interfaces a serviços de estoque, logística e catálogo em Almoxarif, Rastreio e Nexus Games.",
  },
  "Prisma ORM": {
    purpose: "Conecta o código da aplicação ao banco por meio de modelos e consultas tipadas.",
    application: "Usei com PostgreSQL para estruturar dados e consultar registros em Almoxarif e Rastreio de Encomendas.",
  },
  WebSocket: {
    purpose: "Mantém uma conexão aberta para trocar atualizações entre cliente e servidor em tempo real.",
    application: "Apliquei esse tipo de comunicação no acompanhamento dinâmico de entregas com Socket.IO.",
  },
  "Socket.IO": {
    purpose: "Facilita eventos em tempo real entre navegador e servidor, com suporte a reconexão.",
    application: "Integrei atualizações de status e rastreamento de entregas no projeto Almoxarif.",
  },
  PostgreSQL: {
    purpose: "Armazena dados relacionais com consultas e vínculos entre entidades.",
    application: "Modelei dados de estoque, materiais e entregas em projetos como Almoxarif e Rastreio.",
  },
  MySQL: {
    purpose: "É um banco relacional para armazenar e consultar dados usando SQL.",
    application: "Pratico modelagem relacional e consultas; os cases publicados de gestão usam PostgreSQL.",
  },
  Supabase: {
    purpose: "Oferece serviços gerenciados de dados e recursos de back-end para aplicações.",
    application: "Integrei Supabase ao projeto Rastreio de Encomendas junto ao back-end e à persistência de dados.",
  },
  JWT: {
    purpose: "Representa credenciais assinadas usadas para autenticar requisições entre cliente e servidor.",
    application: "Implementei autenticação e controle de acesso com JWT em Almoxarif e Clarity Finanças.",
  },
  Jest: {
    purpose: "Executa testes automatizados de unidades de código e regras da aplicação.",
    application: "Usei para validar comportamentos e regras em projetos full stack como Almoxarif.",
  },
  Cypress: {
    purpose: "Automatiza testes que percorrem a aplicação pelo ponto de vista de quem usa.",
    application: "Apliquei em fluxos de interface e validação de jornadas nos projetos de gestão.",
  },
  Swagger: {
    purpose: "Documenta endpoints, parâmetros e respostas de APIs de forma navegável.",
    application: "Documentei serviços REST de Nexus Games e do painel APS/AFM.",
  },
  Zod: {
    purpose: "Valida dados em tempo de execução usando esquemas declarativos.",
    application: "Usei para validar campos e dados de formulários em projetos como Syntax Wear.",
  },
  "React Hook Form": {
    purpose: "Gerencia valores, erros e envio de formulários React com menos código repetitivo.",
    application: "Integrei com Zod para controlar e validar formulários no fluxo de compra do Syntax Wear.",
  },
  Docker: {
    purpose: "Empacota aplicações e dependências em containers para padronizar ambientes.",
    application: "Usei na configuração do painel APS/AFM para apoiar a execução consistente dos serviços.",
  },
  "Docker Compose": {
    purpose: "Define e inicia vários containers relacionados usando uma configuração única.",
    application: "Pratico a organização de aplicação e serviços dependentes em ambientes locais reproduzíveis.",
  },
  "Git & GitHub": {
    purpose: "Versionam o código e facilitam colaboração, revisão e histórico de mudanças.",
    application: "Mantenho o histórico e os repositórios dos projetos, facilitando acompanhar a evolução de cada entrega.",
  },
  "GitHub Actions": {
    purpose: "Automatiza tarefas de CI, como executar verificações e testes em atualizações do repositório.",
    application: "Exploro workflows para automatizar checagens de build e testes nos fluxos de desenvolvimento.",
  },
  Vercel: {
    purpose: "Publica aplicações web e integra deploys ao fluxo de desenvolvimento.",
    application: "Usei para disponibilizar projetos React e Next.js, incluindo o painel APS/AFM.",
  },
  Railway: {
    purpose: "Hospeda serviços e bancos de dados usados por aplicações web.",
    application: "Publiquei serviços de back-end do Almoxarif junto a outras partes da aplicação.",
  },
  Render: {
    purpose: "Hospeda aplicações e serviços web em ambientes gerenciados.",
    application: "Mantenho como alternativa de publicação; os cases publicados indicam a plataforma usada em cada projeto.",
  },
  Excel: {
    purpose: "Organiza dados, controles, cálculos e relatórios em planilhas.",
    application: "Uso na rotina de controle de estoque, acompanhamento de movimentações e organização de informações operacionais.",
  },
  Word: {
    purpose: "Cria e formata documentos de trabalho e registros administrativos.",
    application: "Uso para organizar documentos e registros ligados aos processos de gestão patrimonial.",
  },
  SIMPAS: {
    purpose: "Apoia processos de gestão de materiais e patrimônio no contexto da administração pública.",
    application: "Uso na rotina profissional para acompanhar processos de almoxarifado e controle patrimonial.",
  },
};

export const deliveries = [
  "Fluxos e protótipos de interface no Figma, com hierarquia visual orientada às necessidades das pessoas usuárias.",
  "Implementação responsiva com HTML semântico, CSS3, Flexbox, Grid e componentes React reutilizáveis.",
  "Integração de interfaces com APIs REST, considerando feedback e diferentes estados da aplicação.",
  "Boas práticas de acessibilidade, incluindo navegação por teclado, foco visível, contraste e estrutura semântica.",
];
