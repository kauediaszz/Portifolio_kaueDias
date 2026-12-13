// Conteúdo provisório. Tudo aqui é placeholder até o Kauê fornecer o material real.

// Dados dos projetos ficam em src/data/projects.ts

import type { TechKey } from "./techIcons";

// Seção "Tecnologias & ferramentas".
// items: chaves de src/data/techIcons.ts (mesmas dos projetos). O editor autocompleta.
export const techGroups: { id: string; title: string; items: TechKey[] }[] = [
  {
    id: "front",
    title: "Front-end",
    items: [
      "react",
      "nextjs",
      "reactNative",
      "flutter",
      "expo",
      "svelte",
      "typescript",
      "vite",
      "tailwind",
      "motion",
      "gsap",
    ],
  },
  {
    id: "back",
    title: "Back-end",
    items: ["node", "python", "php", "laravel", "csharp", "dotnet", "mysql", "gemini", "crux", "playwright", "selenium"],
  },
  {
    id: "infra",
    title: "Infra & Cloud",
    items: ["aws", "cloudflare", "firebase", "apache"],
  },
];

// Experiências. roleEn e descriptionEn: versão em inglês.
export const experiences = [
  {
    role: "Estagiário / Desenvolvimento, Automação, Quality Assurance",
    roleEn: "Intern / Development, Automation, Quality Assurance",
    company: "Lance!",
    period: "02/2026 - 12/2026",
    description: "Atuação em projetos de Automação, Desenvolvimento de Software e Quality Assurance, incluindo o desenvolvimento do Auditor Geral de URLs e Eventos, com validações de URLs, eventos, SEO técnico, Core Web Vitals e Schema Validator; participação no desenvolvimento do Q.A Lance, uma ferramenta de regressão visual para aplicações; execução de testes e validações de qualidade no portal Lance!, identificando inconsistências e oportunidades de melhoria; participação nas etapas de análise e desenvolvimento do aplicativo Lance!, contribuindo para a implementação e evolução de funcionalidades; além de atividades de manutenção e desenvolvimento de aplicações utilizando JavaScript, Node.js, TypeScript, React e Next.js. Experiência prática com desenvolvimento de soluções, automação de processos, testes de software e melhoria contínua de aplicações.",
    descriptionEn: "Worked on Automation, Software Development and Quality Assurance projects, including the development of the General URL and Event Auditor, with validations of URLs, events, technical SEO, Core Web Vitals and Schema Validator; took part in developing Q.A Lance, a visual regression tool for applications; ran quality tests and validations on the Lance! portal, identifying inconsistencies and opportunities for improvement; took part in the analysis and development stages of the Lance! app, contributing to the implementation and evolution of features; and carried out maintenance and development of applications using JavaScript, Node.js, TypeScript, React and Next.js. Hands-on experience with solution development, process automation, software testing and continuous improvement of applications.",
  },
  {
    role: "Atendente / Atendimento ao cliente",
    roleEn: "Attendant / Customer service",
    company: "Torta Mania",
    period: "05/2025 - 11/2025",
    description: "Minha experiência como atendente foi um importante passo na minha carreira. Embora tenha iniciado essa jornada por uma necessidade, encontrei uma oportunidade de desenvolvimento pessoal e profissional que agregou muito à minha formação. Nesse período, aperfeiçoei significativamente minha comunicação interpessoal, oratória, persuasão e habilidades de negociação, aprendendo a compreender diferentes perfis de pessoas, transmitir ideias com clareza e construir relacionamentos de confiança. O contato diário com clientes e colegas também fortaleceu minha capacidade de trabalhar em equipe, lidar com desafios e desenvolver empatia. Levo comigo aprendizados que vão muito além do atendimento e que considero fundamentais para minha atuação como desenvolvedor, pois acredito que a tecnologia exige não apenas conhecimento técnico, mas também comunicação eficiente, colaboração e capacidade de compreender as necessidades das pessoas.",
    descriptionEn: "My experience as an attendant was an important step in my career. Although I started this journey out of necessity, I found an opportunity for personal and professional growth that added a lot to my development. During this period, I greatly improved my interpersonal communication, public speaking, persuasion and negotiation skills, learning to understand different kinds of people, convey ideas clearly and build relationships of trust. Daily contact with customers and coworkers also strengthened my ability to work in a team, handle challenges and develop empathy. I take with me lessons that go far beyond customer service and that I consider essential for my work as a developer, because I believe technology requires not only technical knowledge, but also effective communication, collaboration and the ability to understand people's needs.",
  },
  {
    role: "Estagiário / AWS Cloud Academy",
    roleEn: "Intern / AWS Cloud Academy",
    company: "Compass_UOL",
    period: "11/2024 - 03/2025",
    description: "Neste estágio, tive a oportunidade de ingressar no universo da Computação em Nuvem, desenvolvendo conhecimentos em Linux, automação de tarefas com Python, criação de rotinas agendadas (crons) e análise de dados utilizando Jupyter Notebook e Pandas. Também aprofundei meus estudos em AWS, participando de treinamentos e da implantação de aplicações com serviços como Lambda e S3. Além do desenvolvimento técnico, atuei em projetos reais seguindo metodologias ágeis (Scrum), trabalhando em squads, o que fortaleceu minhas habilidades de comunicação, colaboração, organização e trabalho em equipe.",
    descriptionEn: "In this internship, I had the opportunity to enter the world of Cloud Computing, building knowledge in Linux, task automation with Python, creating scheduled routines (crons) and data analysis using Jupyter Notebook and Pandas. I also deepened my AWS studies, taking part in training and deploying applications with services such as Lambda and S3. Beyond technical development, I worked on real projects following agile methodologies (Scrum), working in squads, which strengthened my communication, collaboration, organization and teamwork skills.",
  },
];

// href: abre o link. copy: o botão copia esse texto ao clicar.
export const contacts: { label: string; href?: string; copy?: string }[] = [
  { label: "userkauedias@gmail.com", copy: "userkauedias@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kaue-victor-527405219/" },
  { label: "GitHub", href: "https://github.com/kauediaszz" },
];