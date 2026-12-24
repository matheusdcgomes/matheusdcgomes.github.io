export type Lang = "en" | "pt";
type Text = Record<Lang, string>;

export const SITE = "https://matheusgomeesdev.github.io";
export const REPOS_PUBLIC = false;

export const profile = {
  name: "Matheus de Carlo Gomes",
  email: "matheus.carlo2015@gmail.com",
  linkedin: "https://www.linkedin.com/in/matheusgomesdev/",
  github: "https://github.com/MatheusGomeesDev",
  role: { en: "Junior Backend Developer", pt: "Desenvolvedor Back-end Júnior" } as Text,
  stack: "Java, Spring Boot, PostgreSQL",
  intro: {
    en: "I build and maintain a production system at GovPass, from the database and REST API to the web interface. In 1.5 years there I went from intern to full-time developer.",
    pt: "Desenvolvo e mantenho um sistema em produção na GovPass, do banco de dados e da API REST até a tela. Em 1 ano e meio, passei de estagiário a desenvolvedor efetivo.",
  } as Text,
  facts: [
    { label: { en: "Now", pt: "Hoje" }, value: { en: "Junior Software Developer, GovPass", pt: "Desenvolvedor de Software Júnior, GovPass" } },
    { label: { en: "Experience", pt: "Experiência" }, value: { en: "Since June 2025", pt: "Desde junho de 2025" } },
    { label: { en: "Main stack", pt: "Stack principal" }, value: { en: "Java, Spring Boot, PostgreSQL", pt: "Java, Spring Boot, PostgreSQL" } },
    { label: { en: "Education", pt: "Formação" }, value: { en: "Systems Analysis and Development, 2026", pt: "Análise e Desenvolvimento de Sistemas, 2026" } },
    { label: { en: "Languages", pt: "Idiomas" }, value: { en: "Portuguese (native), English (advanced)", pt: "Português (nativo), inglês (avançado)" } },
    { label: { en: "Location", pt: "Cidade" }, value: { en: "Curitiba, Brazil (UTC-3)", pt: "Curitiba, Brasil" } },
  ] as { label: Text; value: Text }[],
};

export const jobs = [
  {
    title: { en: "Junior Software Developer", pt: "Desenvolvedor de Software Júnior" } as Text,
    period: { en: "Jan 2026 – Present", pt: "Jan 2026 – atual" } as Text,
    items: [
      { en: "Fixed a billing error that caused a 10% revenue loss and changed the calculation to run in real time.", pt: "Corrigi um erro no faturamento que causava 10% de perda de receita e passei o cálculo para tempo real." },
      { en: "Built a quoting module with a kanban board, PDF documents and customer messages.", pt: "Criei um módulo de orçamentos com quadro kanban, documentos em PDF e mensagens para o cliente." },
      { en: "Automated requests and status checks on external web portals with Selenium.", pt: "Automatizei solicitações e consultas em portais externos com Selenium." },
      { en: "Built a PDF reader that extracts vehicle data and replaced manual typing.", pt: "Criei um leitor de PDF que extrai dados de veículos e substituiu a digitação manual." },
      { en: "Upgraded Spring Boot and moved the GitLab CI pipeline to Java 21.", pt: "Atualizei o Spring Boot e levei o pipeline do GitLab CI para o Java 21." },
    ] as Text[],
  },
  {
    title: { en: "Software Developer Intern", pt: "Estagiário de Desenvolvimento de Software" } as Text,
    period: { en: "Jun 2025 – Dec 2025", pt: "Jun 2025 – Dez 2025" } as Text,
    items: [
      { en: "Worked on production code with Java, Spring Boot and SQL, including the first version of the billing routes.", pt: "Trabalhei em código de produção com Java, Spring Boot e SQL, incluindo a primeira versão das rotas de faturamento." },
      { en: "Moved from small fixes to complete features and was hired full-time.", pt: "Passei de correções pequenas para funcionalidades completas e fui efetivado." },
    ] as Text[],
  },
];

export type Skill = { slug: string; name: string; group: "backend" | "data" | "quality" | "frontend"; govpass?: Text; saferoute?: Text };

export const groups: Record<Skill["group"], Text> = {
  backend: { en: "Backend", pt: "Back-end" },
  data: { en: "Data and documents", pt: "Dados e documentos" },
  quality: { en: "Testing, automation and delivery", pt: "Testes, automação e entrega" },
  frontend: { en: "Frontend and mobile", pt: "Front-end e mobile" },
};

export const skills: Skill[] = [
  { slug: "java", name: "Java", group: "backend", govpass: { en: "Main language, every day", pt: "Linguagem principal, todo dia" }, saferoute: { en: "Whole API, on Java 21", pt: "API inteira, em Java 21" } },
  { slug: "spring-boot", name: "Spring Boot", group: "backend", govpass: { en: "Features, upgrades and scheduled jobs", pt: "Funcionalidades, atualizações e tarefas agendadas" }, saferoute: { en: "Spring Boot 4 in three Maven modules", pt: "Spring Boot 4 em três módulos Maven" } },
  { slug: "rest-apis", name: "REST APIs", group: "backend", govpass: { en: "Public API used by customers, with OpenAPI", pt: "API pública usada por clientes, com OpenAPI" }, saferoute: { en: "API that serves the mobile app", pt: "API que atende o aplicativo" } },
  { slug: "spring-security", name: "Spring Security", group: "backend", govpass: { en: "Permissions per user and features per customer", pt: "Permissões por usuário e funcionalidades por cliente" }, saferoute: { en: "JWT, BCrypt and three access roles", pt: "JWT, BCrypt e três perfis de acesso" } },
  { slug: "postgresql", name: "PostgreSQL", group: "data", govpass: { en: "Schema changes, queries and indexes", pt: "Mudanças de esquema, consultas e índices" }, saferoute: { en: "Schema, constraints and indexes", pt: "Esquema, restrições e índices" } },
  { slug: "spring-data-jpa", name: "Spring Data JPA", group: "data", govpass: { en: "Repositories and custom queries", pt: "Repositórios e consultas próprias" }, saferoute: { en: "Entities and repositories", pt: "Entidades e repositórios" } },
  { slug: "pdf-documents", name: "JasperReports and PDF", group: "data", govpass: { en: "Customer documents, PDF reading and digital signature", pt: "Documentos para clientes, leitura de PDF e assinatura digital" } },
  { slug: "junit", name: "JUnit and Mockito", group: "quality", govpass: { en: "Tests for business rules", pt: "Testes de regras de negócio" }, saferoute: { en: "Tests for services and access rules", pt: "Testes de serviços e regras de acesso" } },
  { slug: "selenium", name: "Selenium", group: "quality", govpass: { en: "Automation of external web portals", pt: "Automação de portais externos" } },
  { slug: "ci", name: "Git and GitLab CI", group: "quality", govpass: { en: "Merge requests and pipeline on Java 21", pt: "Merge requests e pipeline em Java 21" }, saferoute: { en: "Versioned with Git", pt: "Versionado com Git" } },
  { slug: "docker", name: "Docker", group: "quality", saferoute: { en: "API, database and demo data in one command", pt: "API, banco e dados de demonstração em um comando" } },
  { slug: "aws", name: "AWS EC2", group: "quality", saferoute: { en: "Deployed for the final presentation", pt: "Publicado para a apresentação final" } },
  { slug: "vue", name: "Vue 3 and TypeScript", group: "frontend", govpass: { en: "Screens, forms, kanban and dashboards", pt: "Telas, formulários, kanban e painéis" } },
  { slug: "flutter", name: "Flutter", group: "frontend", saferoute: { en: "App with maps, GPS and offline queue", pt: "App com mapas, GPS e fila offline" } },
];

export type Project = {
  slug: string; name: string; kind: Text; period: Text; summary: Text; problem: Text; role: Text; stack: string[];
  sections: { title: Text; items: Text[] }[]; decisions?: { title: Text; text: Text }[];
  shots?: { file: string; alt: Text }[]; code: Text;
};

export const projects: Project[] = [
  {
    slug: "saferoute", name: "SafeRoute",
    kind: { en: "Team capstone project", pt: "TCC em grupo" },
    period: { en: "Aug 2026 – Dec 2026", pt: "Ago 2026 – Dez 2026" },
    summary: { en: "A mobile app and API that let hikers send an SOS without signal and help rescue teams split the search area.", pt: "Um aplicativo e uma API para trilheiros pedirem socorro mesmo sem sinal e para as equipes de resgate dividirem a área de busca." },
    problem: { en: "In remote areas a hiker can lose signal exactly when help is needed. On the other side, rescue teams without a shared map can search the same place twice.", pt: "Em áreas remotas, o trilheiro pode ficar sem sinal bem na hora em que precisa de ajuda. Do outro lado, equipes sem um mapa em comum podem procurar duas vezes no mesmo lugar." },
    role: { en: "The capstone was done in a group. I wrote the code of the API and the app.", pt: "O TCC foi feito em grupo. Eu escrevi o código da API e do aplicativo." },
    stack: ["Java 21", "Spring Boot 4", "PostgreSQL", "Docker", "AWS EC2", "Flutter", "SQLite"],
    sections: [
      { title: { en: "What I built", pt: "O que construí" }, items: [
        { en: "REST API with JWT authentication and three roles: hiker, rescue team and admin.", pt: "API REST com autenticação JWT e três perfis: trilheiro, equipe de resgate e administrador." },
        { en: "Offline queue on the phone for SOS alerts and GPS points, sent when the connection returns.", pt: "Fila offline no celular para alertas de SOS e pontos de GPS, enviados quando a conexão volta." },
        { en: "Search grid with 100 m × 100 m cells that teams claim and mark as verified.", pt: "Grade de busca com células de 100 m × 100 m que as equipes assumem e marcam como verificadas." },
        { en: "Maps saved before the hike, weather forecast, three languages and a dark theme.", pt: "Mapas salvos antes da trilha, previsão do tempo, três idiomas e tema escuro." },
      ] },
    ],
    decisions: [
      { title: { en: "The database prevents duplicate sectors", pt: "O banco impede setores duplicados" }, text: { en: "A unique constraint on incident, row and column stops two teams from creating the same cell at the same moment. The rule holds even if two requests arrive together.", pt: "Uma restrição única em ocorrência, linha e coluna impede que duas equipes criem a mesma célula ao mesmo tempo. A regra vale mesmo se dois pedidos chegarem juntos." } },
      { title: { en: "The SOS keeps its real time", pt: "O SOS guarda a hora real" }, text: { en: "The API stores when the alert was triggered on the phone, not when it reached the server. For a rescue team, that difference changes where to look.", pt: "A API guarda a hora em que o alerta foi acionado no celular, não a hora em que chegou ao servidor. Para a equipe de resgate, essa diferença muda onde procurar." } },
      { title: { en: "Access is checked in the service", pt: "O acesso é conferido no serviço" }, text: { en: "Services check ownership or role before returning someone's location. The API does not start without a JWT secret configured.", pt: "Os serviços conferem se a pessoa é dona do dado ou tem o perfil certo antes de devolver uma localização. A API não inicia sem um segredo JWT configurado." } },
    ],
    shots: [
      { file: "home.png", alt: { en: "App home with a hike in progress and the SOS button", pt: "Início do app com uma trilha em andamento e o botão de SOS" } },
      { file: "sos.png", alt: { en: "SOS confirmation explaining that the alert is saved without internet", pt: "Confirmação de SOS explicando que o alerta fica salvo sem internet" } },
      { file: "rescue-grid.png", alt: { en: "Map with the search grid around the SOS position", pt: "Mapa com a grade de busca em volta da posição do SOS" } },
    ],
    code: { en: "The repositories are private for now.", pt: "Os repositórios estão privados por enquanto." },
  },
  {
    slug: "govpass", name: "GovPass",
    kind: { en: "Professional work", pt: "Trabalho profissional" },
    period: { en: "Jun 2025 – Present", pt: "Jun 2025 – atual" },
    summary: { en: "Features in production for billing, quoting, document reading and portal automation, from the database to the screen.", pt: "Funcionalidades em produção para faturamento, orçamentos, leitura de documentos e automação de portais, do banco até a tela." },
    problem: { en: "The team maintains a system that companies use every day. My work is to remove manual steps, keep charges correct and deliver what customers ask for.", pt: "O time mantém um sistema que empresas usam todo dia. Meu trabalho é tirar etapas manuais, manter a cobrança correta e entregar o que os clientes pedem." },
    role: { en: "I work in a team and take features from the database to production.", pt: "Trabalho em equipe e levo funcionalidades do banco até a produção." },
    stack: ["Java", "Spring Boot", "PostgreSQL", "Selenium", "JasperReports", "Vue 3", "TypeScript", "GitLab CI"],
    sections: [
      { title: { en: "Billing", pt: "Faturamento" }, items: [
        { en: "First version of the billing routes, as an intern.", pt: "Primeira versão das rotas de faturamento, ainda como estagiário." },
        { en: "Error that caused a 10% revenue loss fixed, with the calculation now in real time.", pt: "Erro que causava 10% de perda de receita corrigido, com o cálculo agora em tempo real." },
        { en: "Dashboard that compares two periods.", pt: "Painel que compara dois períodos." },
      ] },
      { title: { en: "Quotes", pt: "Orçamentos" }, items: [
        { en: "Kanban board to follow each quote.", pt: "Quadro kanban para acompanhar cada orçamento." },
        { en: "PDF documents with payment QR code, one by one or in a ZIP file.", pt: "Documentos em PDF com QR Code de pagamento, um por um ou em ZIP." },
        { en: "Customer messages, price tables and Excel export.", pt: "Mensagens para o cliente, tabelas de preço e exportação em Excel." },
      ] },
      { title: { en: "Automation and documents", pt: "Automação e documentos" }, items: [
        { en: "Selenium automations that send requests and check their status on external portals.", pt: "Automações em Selenium que enviam solicitações e consultam o andamento em portais externos." },
        { en: "Dashboard with production, waiting time and failures of the automations.", pt: "Painel com produção, tempo de espera e falhas das automações." },
        { en: "PDF reader for vehicle data, also in batches, and PDFs signed with a digital certificate.", pt: "Leitor de PDF para dados de veículos, também em lote, e PDFs assinados com certificado digital." },
      ] },
      { title: { en: "API and platform", pt: "API e plataforma" }, items: [
        { en: "New endpoints in the public REST API, documented with OpenAPI.", pt: "Novos endpoints na API REST pública, documentados com OpenAPI." },
        { en: "Permissions per user, features per customer and change history.", pt: "Permissões por usuário, funcionalidades por cliente e histórico de alterações." },
        { en: "Spring Boot upgrades, CI on Java 21 and bot protection with Cloudflare Turnstile.", pt: "Atualizações do Spring Boot, CI em Java 21 e proteção contra robôs com Cloudflare Turnstile." },
      ] },
    ],
    code: { en: "Company code is private. This page describes only my own work, in general terms.", pt: "O código da empresa é privado. Esta página descreve só o meu trabalho, em termos gerais." },
  },
];

export const ui = {
  en: {
    resume: "Download resume", email: "Send an email", skills: "Skills", experience: "Experience", projects: "Projects", education: "Education", contributions: "Contributions", contact: "Contact", other: "Português", home: "Home",
    evidence: "Skills and where I used them", evidenceText: "Each filled cell is a real use, at work or in my capstone project.", skill: "Skill", atWork: "GovPass (work)", capstone: "SafeRoute (capstone)", notUsed: "Not used here",
    seeProject: "See project", seeAll: "See details by skill", problem: "The problem", role: "My part", decisions: "Technical decisions", builtWith: "Built with", code: "Code", screens: "Screens", mapCredit: "Map data © OpenStreetMap contributors. The people shown are fictional.",
    degree: "Systems Analysis and Development", school: "Universidade Tuiuti do Paraná", degreePeriod: "Jun 2024 – Dec 2026",
    contribTitle: "contributions in the last 18 months", contribText: "GitHub contributions plus commits from my two GitLab work accounts. Work repositories are private, so only daily counts are shown.", byMonth: "Contributions by month", month: "Month", total: "Total", seeMonths: "See numbers by month", less: "Less", more: "More",
    contactText: "The best ways to reach me are email and LinkedIn.", skip: "Skip to content", updated: "Data until",
  },
  pt: {
    resume: "Baixar currículo", email: "Enviar e-mail", skills: "Competências", experience: "Experiência", projects: "Projetos", education: "Formação", contributions: "Contribuições", contact: "Contato", other: "English", home: "Início",
    evidence: "Competências e onde usei cada uma", evidenceText: "Cada célula preenchida é um uso real, no trabalho ou no TCC.", skill: "Competência", atWork: "GovPass (trabalho)", capstone: "SafeRoute (TCC)", notUsed: "Não usei aqui",
    seeProject: "Ver projeto", seeAll: "Ver detalhes por competência", problem: "O problema", role: "Minha parte", decisions: "Decisões técnicas", builtWith: "Feito com", code: "Código", screens: "Telas", mapCredit: "Dados do mapa © colaboradores do OpenStreetMap. As pessoas mostradas são fictícias.",
    degree: "Análise e Desenvolvimento de Sistemas", school: "Universidade Tuiuti do Paraná", degreePeriod: "Jun 2024 – Dez 2026",
    contribTitle: "contribuições nos últimos 18 meses", contribText: "Contribuições do GitHub somadas aos commits das minhas duas contas de trabalho no GitLab. Os repositórios da empresa são privados, então só aparece a quantidade por dia.", byMonth: "Contribuições por mês", month: "Mês", total: "Total", seeMonths: "Ver números por mês", less: "Menos", more: "Mais",
    contactText: "Os melhores canais são e-mail e LinkedIn.", skip: "Pular para o conteúdo", updated: "Dados até",
  },
} as const;

export const path = (lang: Lang, p = "/") => (lang === "pt" ? `/pt${p}` : p);
export const resumeFile = (lang: Lang) => `/matheus-gomes-cv-${lang}.pdf`;
