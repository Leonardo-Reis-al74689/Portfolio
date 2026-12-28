/** Textos e links do portfolio. */
const GITHUB = 'https://github.com/Leonardo-Reis-al74689';

export const EU = {
  nome: 'Leonardo Reis',
  intro: 'Programador full-stack, de Amarante. Faço interfaces em React e servidores em Node.js e Python.',
  contacto: 'Estou em Amarante e trabalho em português, inglês e espanhol.',
  email: 'leonardomreis3@gmail.com',
  linkedin: 'https://www.linkedin.com/in/leonardo-magalh%C3%A3es-reis-4188b0201/',
  github: GITHUB,
};

export interface Texto { id: string; nome: string; texto: string; com: string; links: { texto: string; url: string }[] }

export const FORMATPT: Texto = {
  id: 'formatpt', nome: 'FormatPT',
  texto: 'O personal trainer cria e atribui os planos, o aluno treina passo a passo no telemóvel, e o treinador vê o que ele fez e o que sentiu. Está em fase de testes e já podes entrar na lista de espera.',
  com: 'PWA instalável pelo browser, em Android e iPhone.',
  links: [{ texto: 'Entrar na lista de espera', url: 'https://formatpt.pages.dev' }],
};
export const TESE: Texto = {
  id: 'tese', nome: '4ALL Care',
  texto: 'Um backoffice para gerir pacientes, cuidadores, médicos e hospitais, e seguir a saúde de cada paciente. Foi o projeto da minha tese de mestrado, proposto pela 4AllSoftware. Fiz o front-end, com cerca de 20 módulos ligados a uma API REST.',
  com: 'Next.js 14, React 18, TypeScript, Tailwind CSS, TanStack Query e Recharts.', links: [],
};
export const SPRINT: Texto = {
  id: 'sprint', nome: 'Sprint Manager',
  texto: 'Um módulo de gestão Scrum para Odoo 17. Leva cada sprint do rascunho ao fim, com backlog, cerimónias e burndown dentro do próprio ERP.',
  com: 'Python, Odoo 17, XML e Docker. São cerca de 2800 linhas de Python.',
  links: [{ texto: 'Ver o código', url: `${GITHUB}/Project_sprint` }],
};
export const TAREFAS: Texto = {
  id: 'tarefas', nome: 'Task Manager',
  texto: 'Um gestor de tarefas com login, limite de pedidos e proteção contra CSRF e XSS. Os testes cobrem 90 a 95% do código e correm no GitHub Actions.',
  com: 'Angular 17, Flask, PostgreSQL e Docker.',
  links: [{ texto: 'Abrir a demo', url: 'https://taskmanager-frontend-pi.vercel.app/' }, { texto: 'Ver o código', url: `${GITHUB}/FullStack-Task-Manager` }],
};
export const ARTIGOS: Texto = {
  id: 'artigos', nome: 'Article Code Generator',
  texto: 'Um formulário que cria, verifica e regista códigos de artigos, como os de packs de meias.',
  com: 'Next.js, React e TypeScript.',
  links: [{ texto: 'Abrir a demo', url: 'https://landing-page-create-articles.vercel.app/' }, { texto: 'Ver o código', url: `${GITHUB}/LandingPageCreateArticles` }],
};

export const PERCURSO = [
  { onde: 'Vivência’s', quando: 'Desde dezembro de 2026, a tempo inteiro', que: 'Programador full-stack', texto: 'Desenvolvimento de software numa empresa de serviços de geriatria.' },
  { onde: 'Sharkcoders', quando: 'Desde setembro de 2026, em part-time', que: 'Professor', texto: 'Ensino programação, robótica, criação de jogos e inteligência artificial a crianças e jovens, em Marco de Canaveses.' },
  { onde: 'Cannabud.ai', quando: 'Março de 2026, uma semana', que: 'Programador full-stack júnior', texto: 'Módulos de gestão de lotes e plantas, com API em Flask, interface em React e dados em PostgreSQL.' },
  { onde: '4AllSoftware', quando: 'Outubro de 2024 a janeiro de 2025, quatro meses', que: 'Programador full-stack júnior', texto: 'Quatro projetos para a Carryt, uma plataforma de entregas na Colômbia: APIs em TypeScript e Node.js, e painéis em React para seguir rotas, encomendas e motoristas em tempo real.' },
  { onde: 'UTAD', quando: 'Vila Real', que: 'Licenciatura e mestrado', texto: 'Engenharia Informática.' },
];
export const FERRAMENTAS = [
  ['Linguagens', 'JavaScript, TypeScript, Python'],
  ['Interfaces', 'React, Next.js, Angular, Vue.js, Tailwind CSS'],
  ['Servidor', 'Node.js, Express, Flask, Odoo 17'],
  ['Dados', 'PostgreSQL, MongoDB, Power BI'],
  ['Entrega', 'Git, Docker, GitHub Actions, Vercel'],
];
