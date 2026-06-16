export const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#skills', label: 'Skills' },
  { href: '#formacao', label: 'Formação' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#contato', label: 'Contato' },
];

// Terminal lines — each line is an array of colored segments.
export const TERMINAL_LINES = [
  [
    { c: 'text-accent-primary', t: '> ' },
    { c: 'text-accent-secondary', t: 'whoami' },
  ],
  [{ c: 'text-text-primary', t: 'Maria Rita da Rocha — Analista de BI & Dev' }],
  [
    { c: 'text-accent-primary', t: '> ' },
    { c: 'text-accent-secondary', t: 'stack' },
    { c: 'text-text-primary', t: ': Python, Power BI, SQL, React, n8n' },
  ],
  [
    { c: 'text-accent-primary', t: '> ' },
    { c: 'text-accent-secondary', t: 'foco' },
    { c: 'text-text-primary', t: ': dados, indicadores e automação' },
  ],
  [{ c: 'text-text-muted', t: '// em busca da primeira oportunidade ✨' }],
];

export const STATS = [
  { num: '5º', label: 'semestre de Eng. da Computação' },
  { num: '5+', label: 'cursos e certificações' },
  { num: '3', label: 'idiomas · PT · EN · ES' },
];

export const SKILL_GROUPS = [
  { label: 'linguagens', items: ['Python', 'JavaScript', 'TypeScript', 'C', 'C++'] },
  { label: 'dados & bi', items: ['Power BI', 'DAX', 'Power Query', 'SQL', 'MySQL', 'Excel'] },
  { label: 'front & back', items: ['React', 'Node.js', 'HTML', 'CSS'] },
  { label: 'ia & automação', items: ['OpenAI', 'Gemini', 'Claude', 'n8n', 'Lovable'] },
  { label: 'ferramentas & gestão', items: ['Git', 'Figma', 'Scrum', 'Kanban'] },
  { label: 'fundamentos', items: ['Estatística Descritiva', 'Lógica de Programação', 'LGPD'] },
];

export const PROJECTS = [
  {
    name: 'RPIF — Registro de Presença do IFMS',
    meta: '2023 · IFMS',
    desc: 'App em AppSheet integrado ao Excel para automatizar o controle de frequência acadêmica via QR Code, substituindo processos manuais por uma coleta de dados ágil, confiável e precisa.',
    tags: ['AppSheet', 'Excel', 'QR Code', 'ETL'],
    live: 'https://www.appsheet.com/Account/Login?appName=REGISTRO%20DE%20PRESEN%C3%87A%20DO%20IF&FullScope=False&provider=google&returnUrl=https%3A%2F%2Fwww.appsheet.com%2Fstart%2F26957959-85b1-451a-9f47-6d95c326dbe5',
  },
];

export const EDUCATION = [
  {
    degree: 'Bacharelado em Engenharia de Computação',
    org: 'Universidade Federal da Grande Dourados (UFGD)',
    period: '2024 — 2028 · em curso',
    detail:
      'Foco em Algoritmos e Estruturas de Dados, POO, Engenharia de Software, Banco de Dados, IA, Sistemas Distribuídos e Redes. Iniciação científica em análise estatística.',
  },
  {
    degree: 'Técnico em Informática para Internet',
    org: 'Instituto Federal de Mato Grosso do Sul (IFMS) · Naviraí',
    period: '2021 — 2023',
    detail:
      'Foco em Banco de Dados, Sistemas Web, Segurança da Informação e Redes. Iniciação científica em dados discretos.',
  },
];

export const ACHIEVEMENTS = [
  'Medalha de Honra ao Mérito — OBR 2021',
  'Coordenadora geral — SIC 2025',
  'Representante institucional — ENEET 2023 (Rio de Janeiro)',
  'Participação — OBI 2021',
  'Apresentadora (estágio) — TV Mais Naviraí',
  'Host do podcast “Pod isso no IF?” — IFMS',
];

export const CERTIFICATIONS = [
  'Power BI — Tetra Educação (2025)',
  'Excel Automate — Tetra Educação (2025)',
  'Introdução ao n8n — SIC (2025)',
];

export const SOCIALS = {
  email: 'rochamariarita81@gmail.com',
  linkedin: 'https://www.linkedin.com/in/maria-rita-da-rocha-aa9a243a7',
  whatsapp: 'https://wa.me/5567999579815',
};
