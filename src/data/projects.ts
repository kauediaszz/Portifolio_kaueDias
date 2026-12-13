import type { TechKey } from "./techIcons";

/**
 * DADOS DOS PROJETOS
 * ------------------
 * A ordem deste array é a ordem das cartas na tela.
 *
 * - description:   ✍️ escreva aqui a descrição de cada projeto.
 * - descriptionEn: ✍️ a mesma descrição em inglês.
 * - images:      caminhos a partir de /public. A primeira é a capa.
 *                Uma imagem só = sem botões de trocar foto. Vazio = placeholder.
 * - tech:        chaves de src/data/techIcons.ts (o editor autocompleta).
 * - github:      deixe vazio ("") enquanto não houver repositório público.
 *                Projeto sem github aparece como "Em andamento".
 */

export type Project = {
  id: string;
  name: string;
  description: string;
  /** descrição em inglês (aparece quando o site está em EN) */
  descriptionEn: string;
  images: string[];
  tech: TechKey[];
  github: string;
};

/** Gera ["/projetos/pasta/01.png", ..., "/projetos/pasta/NN.png"]. */
const gallery = (folder: string, count: number) =>
  Array.from({ length: count }, (_, i) => `/projetos/${folder}/${String(i + 1).padStart(2, "0")}.png`);

const DESCRICAO_PENDENTE = "Adicione a descrição deste projeto aqui.";

export const projects: Project[] = [
  {
    id: "dietaia-mobile",
    name: "DietaI.A Mobile",
    // ✍️ DESCRIÇÃO — DietaI.A Mobile
    description: "Neste projeto, tive a oportunidade de transformar uma aplicação legada inicialmente desenvolvida para web em uma aplicação mobile, participando de sua evolução e adaptação para dispositivos móveis. Durante o desenvolvimento, adquiri experiência prática com React Native, Expo, Node.js e Firebase, com destaque para a integração com a API do Google Gemini para geração de dietas personalizadas por inteligência artificial e a implementação de cadastro e autenticação de usuários utilizando Firebase. O aplicativo realiza cálculos metabólicos e, com base nos dados do usuário, utiliza inteligência artificial para gerar um plano alimentar personalizado. Além disso, permite acompanhar a dieta diariamente e registrar as refeições já consumidas, facilitando o monitoramento da rotina alimentar. O projeto foi desenvolvido em dupla, proporcionando também experiência com Git, versionamento de código e colaboração durante o desenvolvimento. Previsão de lançamento: outubro de 2027 nas lojas Android.",
    descriptionEn: "In this project, I had the opportunity to turn a legacy application originally built for the web into a mobile app, taking part in its evolution and adaptation for mobile devices. During development, I gained hands-on experience with React Native, Expo, Node.js and Firebase, especially integrating the Google Gemini API to generate personalized diets with artificial intelligence and implementing user sign-up and authentication with Firebase. The app performs metabolic calculations and, based on the user's data, uses artificial intelligence to generate a personalized meal plan. It also lets users track their diet daily and log the meals they have already eaten, making it easier to monitor their eating routine. The project was developed in a pair, which also provided experience with Git, code versioning and collaboration during development. Expected release: October 2027 on Android stores.",
    images: gallery("dietaia_mobile", 10),
    tech: ["reactNative", "expo", "node", "gemini", "firebase", "tailwind"],
    github: "https://github.com/kauediaszz/DietaI.A-mobile",
  },
  {
    id: "sites-lanchonete",
    name: "Sites para Lanchonete",
    // ✍️ DESCRIÇÃO — Sites para Lanchonete
    description:"Desenvolvi este projeto com a proposta de transformá-lo em um produto comercial para minha futura empresa, criando uma solução de cardápio digital e pedidos online para lanchonetes. A aplicação utiliza Next.js, React, Svelte, TypeScript, Node.js, Tailwind CSS e Cloudflare, reunindo tecnologias voltadas à criação de interfaces modernas, responsivas e de fácil manutenção. O sistema funciona como um totem de autoatendimento digital, permitindo que os clientes naveguem pelo cardápio, selecionem produtos, personalizem seus pedidos e finalizem a compra diretamente pelo WhatsApp, com a mensagem do pedido automaticamente estruturada. A arquitetura foi pensada para funcionar como um template comercial reutilizável, permitindo criar novos sites para diferentes estabelecimentos e personalizar facilmente cardápios, preços, imagens, horários e informações da loja, sem precisar desenvolver cada aplicação do zero. O objetivo é transformar essa estrutura em um produto escalável, que possa ser adaptado e comercializado para diversos clientes.",
    descriptionEn: "I developed this project with the goal of turning it into a commercial product for my future company, creating a digital menu and online ordering solution for snack bars. The application uses Next.js, React, Svelte, TypeScript, Node.js, Tailwind CSS and Cloudflare, combining technologies focused on building modern, responsive and easy-to-maintain interfaces. The system works as a digital self-service kiosk, allowing customers to browse the menu, select products, customize their orders and complete the purchase directly through WhatsApp, with the order message automatically structured. The architecture was designed as a reusable commercial template, making it possible to create new sites for different businesses and easily customize menus, prices, images, opening hours and store information without building each application from scratch. The goal is to turn this structure into a scalable product that can be adapted and sold to many clients.",
    images: gallery("siteparalanchonetes", 3),
    tech: ["node", "react", "svelte", "typescript", "cloudflare", "tailwind"],
    github: "https://github.com/kauediaszz/sites-para-lanchonete",
  },
  {
    id: "auditor-sitemap",
    name: "Auditor de Sitemap",
    // ✍️ DESCRIÇÃO — Auditor de Sitemap
    description: "Desenvolvi o Sitemap Auditor, uma ferramenta criada para automatizar verificações técnicas e de SEO em sites a partir de seus sitemaps. O projeto surgiu de uma necessidade identificada em uma conversa com meu tech lead no Lance!: encontrar uma maneira mais eficiente de acompanhar a saúde técnica do site, visualizar possíveis erros e facilitar a análise de grandes volumes de URLs. Durante o desenvolvimento, trabalhei com automação em Python, análise de dados, integração com APIs, verificações de QA e desenvolvimento de um dashboard interativo, reunindo informações técnicas em relatórios e gráficos que facilitam a identificação de problemas. Mais do que automatizar verificações, a proposta foi transformar dados em informações relevantes para apoiar a análise técnica e a tomada de decisões.",
    descriptionEn: "I developed Sitemap Auditor, a tool built to automate technical and SEO checks on websites based on their sitemaps. The project came from a need identified in a conversation with my tech lead at Lance!: finding a more efficient way to monitor the site's technical health, spot possible errors and make it easier to analyze large volumes of URLs. During development, I worked with Python automation, data analysis, API integration, QA checks and the development of an interactive dashboard, gathering technical information into reports and charts that make problems easier to identify. More than automating checks, the goal was to turn data into relevant information to support technical analysis and decision-making.",
    images: gallery("sitemap", 1),
    tech: ["python", "playwright", "crux", "tailwind"],
    github: "https://github.com/kauediaszz/auditor-de-sitemap",
  },
  {
    id: "qa-lance",
    name: "Q.A-Lance",
    // ✍️ DESCRIÇÃO — Q.A-Lance
    description: "Automação de testes de regressão web e Filtragem de dados. utilizando Python e Playwright, com o objetivo de reduzir o tempo gasto em validações manuais pós-deploy e aumentar a confiabilidade das entregas. O robô automatiza a navegação por múltiplas páginas, valida elementos críticos da interface, verifica comportamentos responsivos por meio de emulação mobile e gera evidências de execução, incluindo logs, relatórios e capturas de tela. O projeto foi desenvolvido inicialmente para automatizar verificações no portal Lance!, mas estruturado como um template reutilizável para diferentes cenários de QA e testes de regressão.",
    descriptionEn: "Web regression test automation and data filtering using Python and Playwright, aimed at reducing the time spent on manual post-deploy validations and increasing delivery reliability. The bot automates navigation across multiple pages, validates critical interface elements, checks responsive behavior through mobile emulation and generates execution evidence, including logs, reports and screenshots. The project was initially developed to automate checks on the Lance! portal, but it was structured as a reusable template for different QA and regression testing scenarios.",
    images: gallery("q.alance", 2),
    tech: ["python", "playwright", "selenium", "tailwind"],
    github: "https://github.com/kauediaszz/Q.A-Lance",
  },
  {
    id: "saude-e-vida",
    name: "Saúde e Vida",
    // ✍️ DESCRIÇÃO — Saúde e Vida
    description: "Desenvolvi o Saúde e Vida como um projeto acadêmico de backend em PHP, voltado para o gerenciamento de usuários e agendamento de consultas médicas. Durante o desenvolvimento, aprofundei meus conhecimentos em PHP e adquiri experiência prática na implementação de operações CRUD, sistemas de cadastro e autenticação, gerenciamento de sessões e validação de dados. O projeto também proporcionou contato com bancos de dados relacionais e não relacionais, trabalhando conceitos de modelagem, armazenamento, consulta e manipulação de dados em ambientes locais, sem depender de serviços de banco de dados em nuvem. Além disso, apliquei conceitos de segurança no armazenamento e na verificação de senhas, utilizando recursos como password_hash e password_verify. A experiência contribuiu para minha evolução no desenvolvimento backend, especialmente na integração entre PHP, banco de dados e regras de negócio.",
    descriptionEn: "I developed Saúde e Vida as an academic PHP backend project focused on user management and medical appointment scheduling. During development, I deepened my knowledge of PHP and gained hands-on experience implementing CRUD operations, sign-up and authentication systems, session management and data validation. The project also gave me contact with relational and non-relational databases, working with concepts of modeling, storage, querying and data manipulation in local environments, without relying on cloud database services. I also applied security concepts for storing and verifying passwords, using features such as password_hash and password_verify. The experience contributed to my growth in backend development, especially in integrating PHP, databases and business rules.",
    images: gallery("saudeevida", 6),
    tech: ["php", "apache", "mysql", "tailwind"],
    github: "https://github.com/kauediaszz/Saudeevida",
  },
  {
    id: "dieta-ia",
    name: "Dieta.IA",
    // ✍️ DESCRIÇÃO — Dieta.IA
    description: "O Dieta IA foi minha primeira experiência prática desenvolvendo uma aplicação Front-end do zero com React.js, Vite e JavaScript. O projeto consiste em uma aplicação de planejamento alimentar na qual o usuário informa suas características físicas e objetivos para obter resultados personalizados, incluindo cálculos de IMC e estimativa de gasto calórico diário (TDEE). Durante o desenvolvimento, apliquei conceitos de componentização, gerenciamento de estados, manipulação de formulários, validação de dados e construção de interfaces responsivas. Essa primeira versão foi o ponto de partida para a evolução da ideia, que posteriormente se transformou em uma aplicação mobile com novas tecnologias e funcionalidades.",
    descriptionEn: "Dieta IA was my first hands-on experience building a Front-end application from scratch with React.js, Vite and JavaScript. The project is a meal planning application in which users enter their physical characteristics and goals to get personalized results, including BMI calculations and an estimate of daily calorie expenditure (TDEE). During development, I applied concepts of componentization, state management, form handling, data validation and building responsive interfaces. This first version was the starting point for the evolution of the idea, which later became a mobile application with new technologies and features.",
    images: gallery("dietaia_web", 3),
    tech: ["react", "vite", "node", "typescript", "tailwind"],
    github: "https://github.com/kauediaszz/dieta.ia",
  },
  {
    id: "fitcore-erp",
    name: "FitCore ERP",
    // ✍️ DESCRIÇÃO — FitCore ERP (ERP para rede de academias)
    description: "Atualmente, estou desenvolvendo o FitCore ERP, um sistema de gestão voltado para uma rede de academias, criado a partir de uma demanda real de um cliente do segmento fitness. Neste projeto, estou aplicando meus conhecimentos em desenvolvimento de software para construir uma solução que atenda às necessidades operacionais e administrativas do negócio. Durante o desenvolvimento, venho aprofundando minha experiência com C#, lógica de negócio, estruturação de sistemas e desenvolvimento de funcionalidades voltadas à gestão empresarial. O projeto representa uma oportunidade de trabalhar com requisitos reais de um cliente, transformando necessidades do negócio em soluções tecnológicas.",
    descriptionEn: "I'm currently developing FitCore ERP, a management system for a gym chain, created from a real demand from a client in the fitness industry. In this project, I'm applying my software development knowledge to build a solution that meets the business's operational and administrative needs. During development, I've been deepening my experience with C#, business logic, system structuring and building features for business management. The project is an opportunity to work with real client requirements, turning business needs into technological solutions.",
    images: [], // 🖼️ adicionar imagens
    tech: ["csharp", "tailwind"],
    github: "",
  },
  {
    id: "brokerhub-crm",
    name: "BrokerHub CRM",
    // ✍️ DESCRIÇÃO — BrokerHub CRM (CRM para corretores)
    description: "Atualmente, estou desenvolvendo o BrokerHub CRM, um sistema de gestão de relacionamento com clientes voltado para atender às necessidades de uma corretora. O projeto surgiu a partir de uma demanda real de um cliente, permitindo aplicar meus conhecimentos em React, TypeScript, Next.js e Tailwind CSS na construção de uma aplicação moderna, responsiva e orientada às necessidades do negócio. Durante o desenvolvimento, estou aprimorando minhas habilidades em componentização, gerenciamento de estados, organização de código e criação de interfaces, além de adquirir experiência no desenvolvimento de soluções personalizadas para clientes reais.",
    descriptionEn: "I'm currently developing BrokerHub CRM, a customer relationship management system built to meet the needs of a brokerage firm. The project came from a real client demand, allowing me to apply my knowledge of React, TypeScript, Next.js and Tailwind CSS to build a modern, responsive application focused on the business's needs. During development, I'm improving my skills in componentization, state management, code organization and interface design, while gaining experience building custom solutions for real clients.",
    images: [], // 🖼️ adicionar imagens
    tech: ["react", "typescript", "nextjs", "tailwind"],
    github: "",
  },
  {
    id: "edugestor",
    name: "EduGestor",
    // ✍️ DESCRIÇÃO — EduGestor (gestão escolar)
    description: "O EduGestor é um projeto que está atualmente na minha lista de demandas de trabalho, destinado a atender às necessidades de uma escola por meio de um sistema personalizado de gestão escolar. A proposta é centralizar e facilitar processos administrativos e acadêmicos da instituição, transformando suas necessidades em soluções tecnológicas. O projeto será desenvolvido com Laravel e Tailwind CSS, permitindo aplicar e aprofundar meus conhecimentos em desenvolvimento backend, regras de negócio, estruturação de sistemas e construção de interfaces responsivas.",
    descriptionEn: "EduGestor is a project currently on my work backlog, designed to meet a school's needs through a custom school management system. The goal is to centralize and simplify the institution's administrative and academic processes, turning its needs into technological solutions. The project will be developed with Laravel and Tailwind CSS, allowing me to apply and deepen my knowledge of backend development, business rules, system structuring and building responsive interfaces.",
    images: [], // 🖼️ adicionar imagens
    tech: ["laravel", "tailwind"],
    github: "",
  },
  {
    id: "autenticacao-kaue",
    name: "AutenticaçãoKaue",
    // ✍️ DESCRIÇÃO — AutenticaçãoKaue
    description: "O AutenticaçãoKaue é um projeto que está atualmente na minha lista de demandas de trabalho, com foco no desenvolvimento de um sistema de autenticação utilizando .NET e C#. A proposta é implementar uma estrutura organizada para cadastro, login, validação de credenciais e gerenciamento de acesso de usuários. O projeto será uma oportunidade para aprofundar meus conhecimentos no ecossistema .NET, desenvolvimento backend, segurança da informação e integração entre diferentes camadas de uma aplicação, além de aplicar boas práticas de desenvolvimento e construção de interfaces com Tailwind CSS.",
    descriptionEn: "AutenticaçãoKaue is a project currently on my work backlog, focused on developing an authentication system using .NET and C#. The goal is to implement an organized structure for sign-up, login, credential validation and user access management. The project will be an opportunity to deepen my knowledge of the .NET ecosystem, backend development, information security and integration between different layers of an application, while applying good development practices and building interfaces with Tailwind CSS.",
    images: [], // 🖼️ adicionar imagens
    tech: ["dotnet", "csharp", "tailwind"],
    github: "",
  },
];
