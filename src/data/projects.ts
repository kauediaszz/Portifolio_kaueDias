import type { TechKey } from "./techIcons";

/**
 * DADOS DOS PROJETOS
 * ------------------
 * A ordem deste array é a ordem das cartas na tela.
 *
 * - description: ✍️ escreva aqui a descrição de cada projeto.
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
    images: gallery("dietaia_mobile", 10),
    tech: ["reactNative", "expo", "node", "gemini", "firebase", "tailwind"],
    github: "https://github.com/kauediaszz/DietaI.A-mobile",
  },
  {
    id: "sites-lanchonete",
    name: "Sites para Lanchonete",
    // ✍️ DESCRIÇÃO — Sites para Lanchonete
    description:"Desenvolvi este projeto com a proposta de transformá-lo em um produto comercial para minha futura empresa, criando uma solução de cardápio digital e pedidos online para lanchonetes. A aplicação utiliza Next.js, React, Svelte, TypeScript, Node.js, Tailwind CSS e Cloudflare, reunindo tecnologias voltadas à criação de interfaces modernas, responsivas e de fácil manutenção. O sistema funciona como um totem de autoatendimento digital, permitindo que os clientes naveguem pelo cardápio, selecionem produtos, personalizem seus pedidos e finalizem a compra diretamente pelo WhatsApp, com a mensagem do pedido automaticamente estruturada. A arquitetura foi pensada para funcionar como um template comercial reutilizável, permitindo criar novos sites para diferentes estabelecimentos e personalizar facilmente cardápios, preços, imagens, horários e informações da loja, sem precisar desenvolver cada aplicação do zero. O objetivo é transformar essa estrutura em um produto escalável, que possa ser adaptado e comercializado para diversos clientes.",
    images: gallery("siteparalanchonetes", 3),
    tech: ["node", "react", "svelte", "typescript", "cloudflare", "tailwind"],
    github: "https://github.com/kauediaszz/sites-para-lanchonete",
  },
  {
    id: "auditor-sitemap",
    name: "Auditor de Sitemap",
    // ✍️ DESCRIÇÃO — Auditor de Sitemap
    description: "Desenvolvi o Sitemap Auditor, uma ferramenta criada para automatizar verificações técnicas e de SEO em sites a partir de seus sitemaps. O projeto surgiu de uma necessidade identificada em uma conversa com meu tech lead no Lance!: encontrar uma maneira mais eficiente de acompanhar a saúde técnica do site, visualizar possíveis erros e facilitar a análise de grandes volumes de URLs. Durante o desenvolvimento, trabalhei com automação em Python, análise de dados, integração com APIs, verificações de QA e desenvolvimento de um dashboard interativo, reunindo informações técnicas em relatórios e gráficos que facilitam a identificação de problemas. Mais do que automatizar verificações, a proposta foi transformar dados em informações relevantes para apoiar a análise técnica e a tomada de decisões.",
    images: gallery("sitemap", 1),
    tech: ["python", "playwright", "crux", "tailwind"],
    github: "https://github.com/kauediaszz/auditor-de-sitemap",
  },
  {
    id: "qa-lance",
    name: "Q.A-Lance",
    // ✍️ DESCRIÇÃO — Q.A-Lance
    description: "Automação de testes de regressão web e Filtragem de dados. utilizando Python e Playwright, com o objetivo de reduzir o tempo gasto em validações manuais pós-deploy e aumentar a confiabilidade das entregas. O robô automatiza a navegação por múltiplas páginas, valida elementos críticos da interface, verifica comportamentos responsivos por meio de emulação mobile e gera evidências de execução, incluindo logs, relatórios e capturas de tela. O projeto foi desenvolvido inicialmente para automatizar verificações no portal Lance!, mas estruturado como um template reutilizável para diferentes cenários de QA e testes de regressão.",
    images: gallery("q.alance", 2),
    tech: ["python", "playwright", "selenium", "tailwind"],
    github: "https://github.com/kauediaszz/Q.A-Lance",
  },
  {
    id: "saude-e-vida",
    name: "Saúde e Vida",
    // ✍️ DESCRIÇÃO — Saúde e Vida
    description: "Desenvolvi o Saúde e Vida como um projeto acadêmico de backend em PHP, voltado para o gerenciamento de usuários e agendamento de consultas médicas. Durante o desenvolvimento, aprofundei meus conhecimentos em PHP e adquiri experiência prática na implementação de operações CRUD, sistemas de cadastro e autenticação, gerenciamento de sessões e validação de dados. O projeto também proporcionou contato com bancos de dados relacionais e não relacionais, trabalhando conceitos de modelagem, armazenamento, consulta e manipulação de dados em ambientes locais, sem depender de serviços de banco de dados em nuvem. Além disso, apliquei conceitos de segurança no armazenamento e na verificação de senhas, utilizando recursos como password_hash e password_verify. A experiência contribuiu para minha evolução no desenvolvimento backend, especialmente na integração entre PHP, banco de dados e regras de negócio.",
    images: gallery("saudeevida", 6),
    tech: ["php", "apache", "mysql", "tailwind"],
    github: "https://github.com/kauediaszz/Saudeevida",
  },
  {
    id: "dieta-ia",
    name: "Dieta.IA",
    // ✍️ DESCRIÇÃO — Dieta.IA
    description: "O Dieta IA foi minha primeira experiência prática desenvolvendo uma aplicação Front-end do zero com React.js, Vite e JavaScript. O projeto consiste em uma aplicação de planejamento alimentar na qual o usuário informa suas características físicas e objetivos para obter resultados personalizados, incluindo cálculos de IMC e estimativa de gasto calórico diário (TDEE). Durante o desenvolvimento, apliquei conceitos de componentização, gerenciamento de estados, manipulação de formulários, validação de dados e construção de interfaces responsivas. Essa primeira versão foi o ponto de partida para a evolução da ideia, que posteriormente se transformou em uma aplicação mobile com novas tecnologias e funcionalidades.",
    images: gallery("dietaia_web", 3),
    tech: ["react", "vite", "node", "typescript", "tailwind"],
    github: "https://github.com/kauediaszz/dieta.ia",
  },
  {
    id: "fitcore-erp",
    name: "FitCore ERP",
    // ✍️ DESCRIÇÃO — FitCore ERP (ERP para rede de academias)
    description: "Atualmente, estou desenvolvendo o FitCore ERP, um sistema de gestão voltado para uma rede de academias, criado a partir de uma demanda real de um cliente do segmento fitness. Neste projeto, estou aplicando meus conhecimentos em desenvolvimento de software para construir uma solução que atenda às necessidades operacionais e administrativas do negócio. Durante o desenvolvimento, venho aprofundando minha experiência com C#, lógica de negócio, estruturação de sistemas e desenvolvimento de funcionalidades voltadas à gestão empresarial. O projeto representa uma oportunidade de trabalhar com requisitos reais de um cliente, transformando necessidades do negócio em soluções tecnológicas.",
    images: [], // 🖼️ adicionar imagens
    tech: ["csharp", "tailwind"],
    github: "",
  },
  {
    id: "brokerhub-crm",
    name: "BrokerHub CRM",
    // ✍️ DESCRIÇÃO — BrokerHub CRM (CRM para corretores)
    description: "Atualmente, estou desenvolvendo o BrokerHub CRM, um sistema de gestão de relacionamento com clientes voltado para atender às necessidades de uma corretora. O projeto surgiu a partir de uma demanda real de um cliente, permitindo aplicar meus conhecimentos em React, TypeScript, Next.js e Tailwind CSS na construção de uma aplicação moderna, responsiva e orientada às necessidades do negócio. Durante o desenvolvimento, estou aprimorando minhas habilidades em componentização, gerenciamento de estados, organização de código e criação de interfaces, além de adquirir experiência no desenvolvimento de soluções personalizadas para clientes reais.",
    images: [], // 🖼️ adicionar imagens
    tech: ["react", "typescript", "nextjs", "tailwind"],
    github: "",
  },
  {
    id: "edugestor",
    name: "EduGestor",
    // ✍️ DESCRIÇÃO — EduGestor (gestão escolar)
    description: "O EduGestor é um projeto que está atualmente na minha lista de demandas de trabalho, destinado a atender às necessidades de uma escola por meio de um sistema personalizado de gestão escolar. A proposta é centralizar e facilitar processos administrativos e acadêmicos da instituição, transformando suas necessidades em soluções tecnológicas. O projeto será desenvolvido com Laravel e Tailwind CSS, permitindo aplicar e aprofundar meus conhecimentos em desenvolvimento backend, regras de negócio, estruturação de sistemas e construção de interfaces responsivas.",
    images: [], // 🖼️ adicionar imagens
    tech: ["laravel", "tailwind"],
    github: "",
  },
  {
    id: "autenticacao-kaue",
    name: "AutenticaçãoKaue",
    // ✍️ DESCRIÇÃO — AutenticaçãoKaue
    description: "O AutenticaçãoKaue é um projeto que está atualmente na minha lista de demandas de trabalho, com foco no desenvolvimento de um sistema de autenticação utilizando .NET e C#. A proposta é implementar uma estrutura organizada para cadastro, login, validação de credenciais e gerenciamento de acesso de usuários. O projeto será uma oportunidade para aprofundar meus conhecimentos no ecossistema .NET, desenvolvimento backend, segurança da informação e integração entre diferentes camadas de uma aplicação, além de aplicar boas práticas de desenvolvimento e construção de interfaces com Tailwind CSS.",
    images: [], // 🖼️ adicionar imagens
    tech: ["dotnet", "csharp", "tailwind"],
    github: "",
  },
];
