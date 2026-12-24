export type Lang = "en" | "pt";
type Text = Record<Lang, string>;
type Delivery = Text & { area: Text; how?: Text[]; stack?: string[] };

export const SITE = "https://matheusdcgomes.github.io";
export const REPOS_PUBLIC = true;

export const profile = {
  name: "Matheus de Carlo Gomes",
  email: "matheus.carlo2015@gmail.com",
  linkedin: "https://www.linkedin.com/in/matheusdcgomes/",
  github: "https://github.com/matheusdcgomes",
  role: { en: "Junior Backend Developer", pt: "Desenvolvedor Back-end Júnior" } as Text,
  stack: "Java, Spring Boot, PostgreSQL",
  intro: {
    en: "I build and maintain a production system at GovPass, from the database and REST API to the web interface. In 1.5 years there I went from intern to full-time developer.",
    pt: "Desenvolvo e mantenho um sistema em produção na GovPass, do banco de dados e da API REST até a tela. Em 1 ano e meio, passei de estagiário a desenvolvedor efetivo.",
  } as Text,
  about: [
    { en: "I joined GovPass in June 2025, starting with small fixes. Over time I took on complete features, and in January 2026 I was hired full-time.", pt: "Entrei na GovPass em junho de 2025, começando por correções pequenas. Com o tempo passei a entregar funcionalidades completas e, em janeiro de 2026, fui efetivado." },
    { en: "Most of my work removes manual steps for the people who use the system: quotes, document reading and requests on external portals. I work mainly with Java, Spring Boot and PostgreSQL, and I also build the screens in Vue 3.", pt: "Boa parte do meu trabalho é tirar etapas manuais de quem usa o sistema: orçamentos, leitura de documentos e solicitações em portais externos. Trabalho principalmente com Java, Spring Boot e PostgreSQL, e também faço as telas em Vue 3." },
    { en: "I studied Systems Analysis and Development at Universidade Tuiuti do Paraná, from 2024 to 2026. For the team capstone project, I wrote the code of SafeRoute, an app and API for hiker safety.", pt: "Cursei Análise e Desenvolvimento de Sistemas na Universidade Tuiuti do Paraná, de 2024 a 2026. No TCC em grupo, escrevi o código do SafeRoute, um aplicativo e uma API para a segurança de trilheiros." },
  ] as Text[],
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
      { area: { en: "Quotes", pt: "Orçamentos" }, en: "Built the quoting module end to end: kanban board, price tables, PDF documents with a payment QR code and customer messages.", pt: "Criei de ponta a ponta o módulo de orçamentos: quadro kanban, tabelas de preço, PDF com QR Code de pagamento e mensagens para o cliente.",
        how: [
          { en: "The board is in Vue 3 with drag and drop. The API loads one column at a time, with indexes made for that query.", pt: "O quadro é em Vue 3 com arrastar e soltar. A API carrega uma coluna por vez, com índices feitos para essa consulta." },
          { en: "The price comes from the customer's contract. Without a contract, it uses the most specific price table.", pt: "O preço vem do contrato do cliente. Sem contrato, usa a tabela de preço mais específica." },
          { en: "Scheduled jobs flag quotes with no answer after 3 and 7 days and pause them after 14.", pt: "Rotinas agendadas avisam sobre orçamentos sem resposta com 3 e 7 dias e pausam com 14." },
          { en: "The list can be exported to Excel, and the PDFs can be downloaded together in a ZIP file.", pt: "A lista sai em Excel, e os PDFs podem ser baixados juntos em ZIP." },
        ],
        stack: ["Java","Spring Boot","PostgreSQL","Flyway","Vue 3","TypeScript","JasperReports","JUnit","Mockito"] },
      { area: { en: "Billing", pt: "Faturamento" }, en: "Fixed a billing error that caused a 10% revenue loss and changed the calculation to run in real time.", pt: "Corrigi um erro no faturamento que causava 10% de perda de receita e passei o cálculo para tempo real.",
        how: [
          { en: "Each charge is recorded when the event happens, instead of being generated later.", pt: "Cada cobrança é registrada na hora em que o evento acontece, em vez de ser gerada depois." },
          { en: "A PostgreSQL advisory lock per customer and month stops two requests from recording the same charge.", pt: "Uma trava por cliente e mês no PostgreSQL (advisory lock) impede que duas requisições registrem a mesma cobrança." },
          { en: "I also built the dashboard that compares two periods.", pt: "Também fiz o painel que compara dois períodos." },
        ],
        stack: ["Java","Spring Boot","JDBC","PostgreSQL","Vue 3"] },
      { area: { en: "Automation", pt: "Automação" }, en: "Built four Selenium automations that send requests and check their status on external web portals.", pt: "Criei quatro automações em Selenium que enviam solicitações e consultam o andamento em portais externos.",
        how: [
          { en: "Each step of the portal is a class (Page Object), so a change on the site is fixed in one place.", pt: "Cada etapa do portal é uma classe (Page Object), então uma mudança no site é corrigida em um lugar só." },
          { en: "A nightly job closes the numbers of the day, and a dashboard shows output, queue time and failures.", pt: "Uma rotina noturna fecha os números do dia, e um painel mostra produção, tempo na fila e falhas." },
        ],
        stack: ["Java","Selenium","Spring Boot","PostgreSQL","Vue 3"] },
      { area: { en: "Documents", pt: "Documentos" }, en: "Built a PDF reader that extracts vehicle data, one file at a time or in batches, replacing manual typing.", pt: "Criei um leitor de PDF que extrai dados de veículos, um arquivo por vez ou em lote, no lugar da digitação manual.",
        how: [
          { en: "PDFBox extracts the text, and regular expressions find the plate, year, city and weight.", pt: "O PDFBox extrai o texto, e expressões regulares encontram placa, ano, município e peso." },
          { en: "In a batch, the screen shows the result of each file.", pt: "No lote, a tela mostra o resultado de cada arquivo." },
          { en: "I also sign PDFs with a digital certificate, following the PAdES standard.", pt: "Também assino PDFs com certificado digital, no padrão PAdES." },
        ],
        stack: ["Java","PDFBox","Regex","Bouncy Castle","Vue 3"] },
      { area: { en: "Public API", pt: "API pública" }, en: "Extended the public REST API used by customers, documented with OpenAPI.", pt: "Ampliei a API REST pública usada pelos clientes, documentada com OpenAPI.",
        how: [
          { en: "Added creation, search and editing of vehicles, license queries and control of the page size.", pt: "Incluí cadastro, busca e edição de veículos, consulta de licenças e controle do tamanho da página." },
        ],
        stack: ["Java","Spring Boot","OpenAPI"] },
      { area: { en: "Access", pt: "Acesso" }, en: "Added per-user permissions, per-customer features and Cloudflare Turnstile against bots.", pt: "Implementei permissões por usuário, funcionalidades por cliente e o Cloudflare Turnstile contra robôs.",
        how: [
          { en: "An annotation says which permission or feature the endpoint needs, and Spring AOP checks it before the method runs.", pt: "Uma anotação diz qual permissão ou funcionalidade o endpoint exige, e o Spring AOP confere antes de o método rodar." },
          { en: "On the screen, a Vue component hides what the customer does not have.", pt: "Na tela, um componente Vue esconde o que o cliente não tem." },
          { en: "The change history shows who edited each field, with the old and the new value.", pt: "O histórico de alterações mostra quem editou cada campo, com o valor antigo e o novo." },
        ],
        stack: ["Spring AOP","Spring Security","PostgreSQL","Vue 3","Cloudflare Turnstile"] },
      { area: { en: "Platform", pt: "Plataforma" }, en: "Upgraded Spring Boot from 3.3 to 3.5 and moved the GitLab CI pipeline from Java 16 to 21.", pt: "Atualizei o Spring Boot de 3.3 para 3.5 e levei o pipeline do GitLab CI do Java 16 para o 21.",
        how: [
          { en: "Fixed what the new version broke and cleaned up the warnings it brought.", pt: "Corrigi o que a versão nova quebrou e limpei os avisos que ela trouxe." },
        ],
        stack: ["Java 21","Spring Boot","Maven","GitLab CI"] },
    ] as Delivery[],
  },
  {
    title: { en: "Software Developer Intern", pt: "Estagiário de Desenvolvimento de Software" } as Text,
    period: { en: "Jun 2025 – Dec 2025", pt: "Jun 2025 – Dez 2025" } as Text,
    items: [
      { area: { en: "First deliveries", pt: "Primeiras entregas" }, en: "Worked on production code with Java, Spring Boot and SQL, including the first version of the billing routes.", pt: "Trabalhei em código de produção com Java, Spring Boot e SQL, incluindo a primeira versão das rotas de faturamento.",
        how: [
          { en: "The routes generated the billing, checked if it already existed and deleted it when needed.", pt: "As rotas geravam o faturamento, conferiam se ele já existia e apagavam quando preciso." },
          { en: "Fixed the search that gets vehicle data by plate from external services.", pt: "Corrigi a busca que traz os dados do veículo pela placa em serviços externos." },
          { en: "Started the PDF reader that I finished later as a full-time developer.", pt: "Comecei o leitor de PDF, que terminei depois já efetivado." },
        ],
        stack: ["Java","Spring Boot","SQL"] },
      { area: { en: "Growth", pt: "Evolução" }, en: "Moved from small fixes to complete features and was hired full-time.", pt: "Passei de correções pequenas para funcionalidades completas e fui efetivado." },
    ] as Delivery[],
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
  { slug: "java", name: "Java", group: "backend", govpass: { en: "Main language, every day: business rules, integrations, scheduled jobs and automations", pt: "Linguagem principal, todo dia: regras de negócio, integrações, rotinas agendadas e automações" }, saferoute: { en: "The whole API, on Java 21", pt: "A API inteira, em Java 21" } },
  { slug: "spring-boot", name: "Spring Boot", group: "backend", govpass: { en: "REST services, scheduled jobs and the upgrade from 3.3 to 3.5", pt: "Serviços REST, rotinas agendadas e a atualização de 3.3 para 3.5" }, saferoute: { en: "Spring Boot 4, split into three Maven modules", pt: "Spring Boot 4, dividido em três módulos Maven" } },
  { slug: "rest-apis", name: "REST APIs", group: "backend", govpass: { en: "Endpoints for the web app and a public API for customers, with OpenAPI", pt: "Endpoints para o sistema web e uma API pública para clientes, com OpenAPI" }, saferoute: { en: "API for the mobile app, with one place to handle errors", pt: "API do aplicativo, com um só lugar para tratar erros" } },
  { slug: "spring-security", name: "Spring Security and AOP", group: "backend", govpass: { en: "Permissions per user and features per customer, checked with my own annotations", pt: "Permissões por usuário e funcionalidades por cliente, conferidas com anotações próprias" }, saferoute: { en: "JWT login, BCrypt passwords and three access roles", pt: "Login com JWT, senhas com BCrypt e três perfis de acesso" } },
  { slug: "postgresql", name: "PostgreSQL and Flyway", group: "data", govpass: { en: "Migrations, indexes created without blocking the table and a lock against double charging", pt: "Migrações, índices criados sem travar a tabela e uma trava contra cobrança dupla" }, saferoute: { en: "Five migrations, indexes and a unique constraint for the search grid", pt: "Cinco migrações, índices e uma restrição única para a grade de busca" } },
  { slug: "spring-data-jpa", name: "Spring Data JPA", group: "data", govpass: { en: "Repositories with custom queries, and plain JDBC where I needed the lock", pt: "Repositórios com consultas próprias, e JDBC puro onde precisei da trava" }, saferoute: { en: "Entities and repositories in their own module", pt: "Entidades e repositórios em um módulo próprio" } },
  { slug: "pdf-documents", name: "PDF documents", group: "data", govpass: { en: "Reports with JasperReports, text reading with PDFBox and regex, digital signature with Bouncy Castle", pt: "Relatórios com JasperReports, leitura de texto com PDFBox e regex, assinatura digital com Bouncy Castle" } },
  { slug: "junit", name: "JUnit and Mockito", group: "quality", govpass: { en: "Unit tests for quotes and pricing rules", pt: "Testes unitários das regras de orçamento e de preço" }, saferoute: { en: "Tests for sign-up, rescue teams, incidents, search grid and SOS time", pt: "Testes de cadastro, equipes de resgate, ocorrências, grade de busca e hora do SOS" } },
  { slug: "selenium", name: "Selenium", group: "quality", govpass: { en: "Four automations on external portals, organized with Page Objects", pt: "Quatro automações em portais externos, organizadas com Page Objects" } },
  { slug: "ci", name: "Git and GitLab CI", group: "quality", govpass: { en: "Branches, merge requests and the pipeline that I moved to Java 21", pt: "Branches, merge requests e o pipeline que levei para o Java 21" }, saferoute: { en: "API and app in public repositories on GitHub", pt: "API e aplicativo em repositórios públicos no GitHub" } },
  { slug: "docker", name: "Docker", group: "quality", saferoute: { en: "API, PostgreSQL and demo data up with one command", pt: "API, PostgreSQL e dados de demonstração no ar com um comando" } },
  { slug: "aws", name: "AWS EC2", group: "quality", saferoute: { en: "API deployed for the final presentation", pt: "API publicada para a apresentação final" } },
  { slug: "vue", name: "Vue 3 and TypeScript", group: "frontend", govpass: { en: "Drag-and-drop kanban, forms, batch import and dashboards with charts", pt: "Kanban com arrastar e soltar, formulários, importação em lote e painéis com gráficos" } },
  { slug: "flutter", name: "Flutter", group: "frontend", saferoute: { en: "App with maps, GPS, three languages and a SQLite queue for when there is no signal", pt: "Aplicativo com mapas, GPS, três idiomas e uma fila em SQLite para quando não há sinal" } },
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
      { file: "teams.png", alt: { en: "Rescue team screen with the open incidents", pt: "Tela da equipe de resgate com as ocorrências abertas" } },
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
    sections: jobs[0].items.map((i) => ({ title: i.area, items: [i, ...(i.how ?? [])] })),
    code: { en: "Company code is private. This page describes only my own work, in general terms.", pt: "O código da empresa é privado. Esta página descreve só o meu trabalho, em termos gerais." },
  },
];

export const ui = {
  en: {
    resume: "Download resume", email: "Send an email", skills: "Skills", experience: "Experience", projects: "Projects", education: "Education", contributions: "Contributions", contact: "Contact", other: "Português", home: "Home",
    evidence: "Skills and where I used them", evidenceText: "Every line is a real use, at work or in my capstone project.", skill: "Skill", atWork: "GovPass (work)", capstone: "SafeRoute (capstone)", notUsed: "Not used here",
    seeProject: "See project", seeAll: "See details by skill", problem: "The problem", role: "My part", decisions: "Technical decisions", builtWith: "Built with", code: "Code", screens: "Screens", testData: "The screens show test data.",
    degree: "Systems Analysis and Development", school: "Universidade Tuiuti do Paraná", degreePeriod: "Jun 2024 – Dec 2026",
    contribTitle: "contributions in the last 18 months", contribText: "GitHub contributions plus commits from my two GitLab work accounts. Work repositories are private, so only daily counts are shown.", byMonth: "Contributions by month", month: "Month", total: "Total", seeMonths: "See numbers by month", less: "Less", more: "More",
    contactText: "The best ways to reach me are email and LinkedIn.", photoAlt: "Matheus de Carlo Gomes smiling in front of a bamboo grove", about: "About me", hello: "Hi, I am Matheus de Carlo Gomes. I live in Curitiba, Brazil.", headline: "Java backend developer", atGovpass: "What I do at GovPass", seeProjects: "See my work", profileApi: "My profile as an API response", before: "Before that, as an intern", activeDays: "days with contributions", type: "Type", period: "Period", openCode: "Public on GitHub", privateCode: "Private", whereUsed: "See where I used each one", moreGovpass: "See my work at GovPass in detail", moreSaferoute: "See the project", resumeShort: "Resume", skip: "Skip to content", updated: "Data until",
  },
  pt: {
    resume: "Baixar currículo", email: "Enviar e-mail", skills: "Competências", experience: "Experiência", projects: "Projetos", education: "Formação", contributions: "Contribuições", contact: "Contato", other: "English", home: "Início",
    evidence: "Competências e onde usei cada uma", evidenceText: "Cada linha é um uso real, no trabalho ou no TCC.", skill: "Competência", atWork: "GovPass (trabalho)", capstone: "SafeRoute (TCC)", notUsed: "Não usei aqui",
    seeProject: "Ver projeto", seeAll: "Ver detalhes por competência", problem: "O problema", role: "Minha parte", decisions: "Decisões técnicas", builtWith: "Feito com", code: "Código", screens: "Telas", testData: "As telas mostram dados de teste.",
    degree: "Análise e Desenvolvimento de Sistemas", school: "Universidade Tuiuti do Paraná", degreePeriod: "Jun 2024 – Dez 2026",
    contribTitle: "contribuições nos últimos 18 meses", contribText: "Contribuições do GitHub somadas aos commits das minhas duas contas de trabalho no GitLab. Os repositórios da empresa são privados, então só aparece a quantidade por dia.", byMonth: "Contribuições por mês", month: "Mês", total: "Total", seeMonths: "Ver números por mês", less: "Menos", more: "Mais",
    contactText: "Os melhores canais são e-mail e LinkedIn.", photoAlt: "Matheus de Carlo Gomes sorrindo na frente de um bambuzal", about: "Sobre mim", hello: "Oi, eu sou o Matheus de Carlo Gomes. Moro em Curitiba, PR.", headline: "Desenvolvedor back-end Java", atGovpass: "O que eu faço na GovPass", seeProjects: "Ver meu trabalho", profileApi: "Meu perfil como resposta de uma API", before: "Antes disso, como estagiário", activeDays: "dias com contribuições", type: "Tipo", period: "Período", openCode: "Público no GitHub", privateCode: "Privado", whereUsed: "Ver onde usei cada uma", moreGovpass: "Ver meu trabalho na GovPass em detalhes", moreSaferoute: "Ver o projeto", resumeShort: "Currículo", skip: "Pular para o conteúdo", updated: "Dados até",
  },
} as const;

export const path = (lang: Lang, p = "/") => (lang === "pt" ? `/pt${p}` : p);
export const skillName = (lang: Lang, name: string) => (lang === "pt" ? name.replace(" and ", " e ").replace("REST APIs", "APIs REST").replace("PDF documents", "Documentos em PDF") : name);
export const resumeFile = (lang: Lang) => `/matheus-gomes-cv-${lang}.pdf`;

// Technology name -> file in public/icons (Devicon, MIT). The first match wins.
const icons: [RegExp, string][] = [
  [/^Java\b/, "java"], [/^Spring/, "spring"], [/^(REST|OpenAPI)/, "openapi"], [/^(PostgreSQL|SQL$|Flyway)/, "postgresql"], [/^JUnit/, "junit"], [/^Selenium/, "selenium"],
  [/^Git and/, "gitlab"], [/^Docker/, "docker"], [/^AWS/, "aws"], [/^Vue/, "vue"], [/^Flutter/, "flutter"], [/^SQLite/, "sqlite"],
];
export const icon = (name: string) => icons.find(([test]) => test.test(name))?.[1];

const names = (lang: Lang, ...of: Skill["group"][]) => skills.filter((s) => of.includes(s.group)).flatMap((s) => skillName(lang, s.name).split(/ and | e /));
export type Route = { path: string; body: Record<string, string | string[]> };
export const routes = (lang: Lang): Route[] => lang === "en" ? [
  { path: "/matheus", body: { name: profile.name, role: profile.role.en, city: "Curitiba, Brazil", company: "GovPass", education: "Systems Analysis and Development", languages: ["Portuguese", "English"] } },
  { path: "/matheus/stack", body: { backend: names(lang, "backend"), data: names(lang, "data"), quality: names(lang, "quality"), frontend: names(lang, "frontend") } },
  { path: "/matheus/path", body: { "2024": "Started college", "2025": "Intern at GovPass", "2026": ["Hired full-time", "SafeRoute capstone", "College completed"] } },
] : [
  { path: "/matheus", body: { nome: profile.name, cargo: profile.role.pt, cidade: "Curitiba, PR", empresa: "GovPass", formacao: "Análise e Desenvolvimento de Sistemas", idiomas: ["português", "inglês"] } },
  { path: "/matheus/stack", body: { backend: names(lang, "backend"), dados: names(lang, "data"), qualidade: names(lang, "quality"), frontend: names(lang, "frontend") } },
  { path: "/matheus/caminho", body: { "2024": "Entrei na faculdade", "2025": "Estágio na GovPass", "2026": ["Efetivado", "TCC SafeRoute", "Faculdade concluída"] } },
];
