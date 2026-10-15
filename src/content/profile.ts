import {
  Building2,
  CalendarDays,
  HeartHandshake,
  Landmark,
  Languages,
  Layers,
  Stethoscope,
} from "lucide-react";
import type { ComponentType } from "react";

export const profile = {
  fullName: "Ariel Vinicius França",
  shortName: "Ariel",
  displayName: "Ariel França",
  title: "Desenvolvedor Full Stack",
  headlineLines: ["Dev full stack", "Java · Spring · Node · React"] as const,
  tagline:
    "Projeto e construo APIs e sistemas do banco à interface — SaaS multi-tenant, CRM e IA.",
  location: "Forquilhinhas — São José / SC",
  email: "france.dev@outlook.com",
  phone: "+55 (48) 9 9900-1799",
  siteUrl: "https://ariel-dev.francetech.com.br",
  social: {
    linkedin: "https://linkedin.com/in/arielvinis",
    github: "https://github.com/ArielVinis",
  },
  portrait: {
    src: "/profile.jpeg",
    hoverSrc: "/profile.jpeg",
    alt: "Retrato profissional de Ariel Vinicius França",
  },
  ogImage: "/og-image.png",
  linkedinBanner: "/linkedin-banner.png",
} as const;

export const siteCopy = {
  name: "Ariel França",
  description:
    "Portfólio de Ariel Vinicius França — desenvolvedor full stack com foco em back-end. APIs, SaaS multi-tenant, integrações CRM e recursos de IA.",
  keywords: [
    "Ariel França",
    "desenvolvedor full stack",
    "back-end",
    "TypeScript",
    "Java",
    "Node.js",
    "NestJS",
    "Spring Boot",
    "React",
    "Next.js",
    "AWS",
    "portfólio",
    "São José SC",
  ],
  nav: {
    ariaLabel: "Principal",
    home: "Início",
    projects: "Projetos",
    about: "Sobre",
    themeLight: "Mudar para tema claro",
    themeDark: "Mudar para tema escuro",
    themeToggle: "Alternar tema",
  },
  skipToContent: "Ir para o conteúdo principal",
  hero: {
    greeting: "Olá, eu sou Ariel",
  },
  ctas: {
    contact: "Contato",
    viewWork: "Ver meu trabalho",
    seeProjects: "Ver projetos",
    viewAllProjects: "Ver todos os projetos",
  },
  contact: {
    title: "Vamos conversar",
    body: "Aberto a novos projetos, ideias e oportunidades. É só chamar.",
    emailCopied: "E-mail copiado",
    copyEmail: (email: string) => `Copiar ${email}`,
    showEmail: "Mostrar e-mail",
    footerBuilt: "2026 © Feito com Next.js",
    footerBy: "Por Ariel França",
  },
  projectsPage: {
    title: "Trabalho recente",
    subtitle:
      "Produtos em produção, APIs comercializadas e projetos que entreguei de ponta a ponta.",
  },
  projectsSection: {
    title: "Meus projetos",
    subtitle:
      "De SaaS multi-tenant a APIs e PWAs — alguns projetos que já foram para produção.",
  },
  about: {
    metaTitle: "Sobre",
    metaDescription:
      "Sobre Ariel Vinicius França — trajetória, formação e como entrar em contato.",
    greetingPrefix: "Olá! Eu sou",
    paragraphs: [
      "Desenvolvedor full stack com foco em back-end. Projeto e construo APIs e sistemas do banco de dados à interface, com experiência em SaaS multi-tenant em produção, integrações com CRM e recursos de IA.",
      "Desde 2024 atuo em ferramentas internas e projetos próprios, incluindo um SaaS multi-tenant em produção, uma API vendida comercialmente e diversas automações e integrações.",
      "Atualmente desenvolvo APIs e backend para a Roxo, empresa americana de tradução de documentos — Node.js e TypeScript, com CRM, IA, Astro, Redis e AWS.",
    ] as const,
  },
  home: {
    metaTitle: "França Dev",
    metaDescription: (description: string) => `${description}`,
  },
  experience: {
    title: "Experiência",
    showLess: "Mostrar menos",
    showMore: (n: number) => `Mostrar mais ${n}`,
  },
  education: {
    title: "Formação",
  },
  skills: {
    title: "O que eu faço",
  },
  stack: {
    title: "Stack",
    resetAria: "Reiniciar stack",
  },
} as const;

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  slug?: string;
  brand?: string;
};

export const experience: ExperienceEntry[] = [
  {
    company: "Roxo — Document Translation Company",
    role: "Software Engineer",
    period: "Out 2026 – presente",
    brand: "#7C3AED",
  },
  {
    company: "AG TaxTech",
    role: "Assistente — Inovação e Tecnologia",
    period: "Set 2025 – Ago 2026",
    brand: "#0F172A",
  },
  {
    company: "Maffezzolli Soluções Financeiras",
    role: "Desenvolvedor Full Stack",
    period: "Mar 2025 – Jul 2025",
    brand: "#166534",
  },
  {
    company: "Projetos próprios",
    role: "Desenvolvedor Full Stack",
    period: "2024 – presente",
    brand: "#1D4ED8",
  },
];

export type EducationEntry = {
  school: string;
  degree: string;
  period: string;
  slug?: string;
};

export const education: EducationEntry[] = [
  {
    school: "Anhanguera",
    degree: "Análise e Desenvolvimento de Sistemas",
    period: "Concluído 06/2026",
  },
  {
    school: "Idiomas",
    degree: "Inglês avançado · Espanhol avançado",
    period: "Atual",
  },
];

export const skills: string[] = [
  "APIs e sistemas full stack",
  "Foco em back-end",
  "Node.js, NestJS e Fastify",
  "Java e Spring Boot",
  "Python e FastAPI",
  "React, Next.js e Astro",
  "PostgreSQL, Redis e AWS",
  "Integrações CRM e IA",
  "Vitest, JUnit e Playwright",
  "Clean Code, SOLID e DDD",
];

export type StackChip = {
  label: string;
  slug: string;
  bg: string;
  fg: string;
  iconUrl?: string;
};

export const stackChips: StackChip[] = [
  { label: "TypeScript", slug: "typescript", bg: "#2F74C0", fg: "#ffffff" },
  { label: "Java", slug: "openjdk", bg: "#ED8B00", fg: "#0a0a0a" },
  { label: "Node.js", slug: "nodedotjs", bg: "#339933", fg: "#ffffff" },
  { label: "NestJS", slug: "nestjs", bg: "#E0234E", fg: "#ffffff" },
  { label: "Fastify", slug: "fastify", bg: "#000000", fg: "#ffffff" },
  { label: "Spring Boot", slug: "springboot", bg: "#6DB33F", fg: "#ffffff" },
  { label: "React", slug: "react", bg: "#1FB6CB", fg: "#ffffff" },
  { label: "Next.js", slug: "nextdotjs", bg: "#1f1f1f", fg: "#ffffff" },
  { label: "PostgreSQL", slug: "postgresql", bg: "#4169E1", fg: "#ffffff" },
  { label: "Docker", slug: "docker", bg: "#2496ED", fg: "#ffffff" },
  { label: "GitHub", slug: "github", bg: "#181717", fg: "#ffffff" },
  { label: "Cursor", slug: "cursor", bg: "#111111", fg: "#ffffff" },
  { label: "Git", slug: "git", bg: "#F05032", fg: "#ffffff" },
  { label: "MongoDB", slug: "mongodb", bg: "#47A248", fg: "#ffffff" },
  { label: "Redis", slug: "redis", bg: "#DC382D", fg: "#ffffff" },
  { label: "Astro", slug: "astro", bg: "#FF5D01", fg: "#ffffff" },
  {
    label: "AWS",
    slug: "aws",
    bg: "#FF9900",
    fg: "#0a0a0a",
    iconUrl: "/aws.svg",
  },
  { label: "RabbitMQ", slug: "rabbitmq", bg: "#FF6600", fg: "#ffffff" },
  { label: "Python", slug: "python", bg: "#3776AB", fg: "#ffffff" },
  { label: "Django", slug: "django", bg: "#092E20", fg: "#ffffff" },
  { label: "FastAPI", slug: "fastapi", bg: "#009688", fg: "#ffffff" },
];

export type ProjectIcon = ComponentType<{ className?: string }>;

export type Project = {
  id: string;
  icon: ProjectIcon;
  iconLabel: string;
  title: string;
  description: string;
  meta: string;
  imageRatio: number;
  image: string;
  imageAlt: string;
  href?: string;
};

export const projects: Project[] = [
  {
    id: "roxo",
    icon: Languages,
    iconLabel: "Roxo",
    title:
      "APIs e backend para empresa americana de tradução de documentos — arquitetura, CRM e IA.",
    description:
      "Node.js e TypeScript na camada de serviços, com integrações de CRM, recursos de inteligência artificial, Astro, Redis e AWS. Atuação remota (Flórida / EUA).",
    meta: "Roxo · Software Engineer · 2026 – presente",
    imageRatio: 16 / 10,
    image: "/projects/roxo.svg",
    imageAlt: "Preview do trabalho em backend na Roxo",
  },
  {
    id: "movi",
    icon: Stethoscope,
    iconLabel: "Movi Clínicas",
    title:
      "SaaS multi-tenant de gestão para clínicas — agenda, prontuário, financeiro e billing em produção.",
    description:
      "Next.js, Prisma e PostgreSQL com Better Auth, RBAC, Stripe, filas e documentação técnica. Em produção em movi-clinicas.francetech.com.br.",
    meta: "Projeto próprio · SaaS · 2026 – presente",
    imageRatio: 16 / 10,
    image: "/projects/movi.svg",
    imageAlt: "Preview do Movi — sistema de gestão para clínicas",
    href: "https://movi-clinicas.francetech.com.br",
  },
  {
    id: "mastersys",
    icon: Layers,
    iconLabel: "Master System",
    title:
      "API Spring Boot de gestão de pagamentos e planos — desenvolvida e vendida para escolas de luta.",
    description:
      "Spring Boot 3, JPA/Hibernate, specifications, DTOs, exception handler, OpenAPI e testes JUnit. Entrega freelance comercializada.",
    meta: "Freelance · API vendida · 2025",
    imageRatio: 16 / 10,
    image: "/projects/mastersys.svg",
    imageAlt: "Preview da API MasterSys",
  },
  {
    id: "maffezzolli",
    icon: Landmark,
    iconLabel: "Maffezzolli",
    title:
      "Sistema de antecipação de FGTS — back-end Rails, front Next.js e integração com bancos parceiros.",
    description:
      "APIs REST de J17Bank e Uy3 com validação de saldo em tempo real; ~20 colaboradores e ~500 clientes/dia. Automação WhatsApp e MetaBusiness, com fluxo Git e code review em equipe.",
    meta: "Maffezzolli Soluções Financeiras · 2025",
    imageRatio: 16 / 10,
    image: "/projects/maffezzolli.svg",
    imageAlt: "Preview do sistema de antecipação de FGTS — Maffezzolli",
  },
  {
    id: "france-barbershop",
    icon: CalendarDays,
    iconLabel: "France Barbershop",
    title:
      "PWA de agendamento para barbearias — cliente final e gestão do estabelecimento.",
    description:
      "Next.js e TypeScript com Tailwind. Evolução de uma API Spring Boot própria (JPA, OpenFeign, Actuator, Swagger).",
    meta: "Projeto próprio · PWA · 2024 – presente",
    imageRatio: 16 / 10,
    image: "/projects/barbershop.svg",
    imageAlt: "Preview do France Barbershop",
  },
  {
    id: "lia-ag",
    icon: Building2,
    iconLabel: "LIA · AG TaxTech",
    title:
      "Ferramentas internas ponta a ponta — qualificação de leads (~22 mil CNPJs/mês) e automações.",
    description:
      "API + React/Next.js, integração HubSpot ↔ HotsCool via webhook, auth Microsoft e assinaturas de e-mail que reduziram de dias para minutos.",
    meta: "AG TaxTech · 2025 – 2026",
    imageRatio: 16 / 10,
    image: "/projects/lia.svg",
    imageAlt: "Preview das ferramentas internas AG TaxTech",
  },
  {
    id: "escolinha",
    icon: HeartHandshake,
    iconLabel: "Escolinha de Futebol",
    title: "Sistema de gestão voluntário para escolinha de futebol infantil.",
    description:
      "Java, Spring Boot, PostgreSQL e Flyway — contribuição social com stack backend sólida.",
    meta: "Voluntário · 2024",
    imageRatio: 16 / 10,
    image: "/projects/escolinha.svg",
    imageAlt: "Preview do sistema da escolinha de futebol",
  },
];

export const polaroidImages = [
  { id: "a", src: "", rotate: -8, alt: "" },
  {
    id: "b",
    src: "",
    rotate: 6,
    alt: "",
  },
  { id: "c", src: "", rotate: -4, alt: "" },
  {
    id: "d",
    src: "",
    rotate: 7,
    alt: "",
  },
  { id: "e", src: "", rotate: -6, alt: "" },
  {
    id: "f",
    src: "",
    rotate: 5,
    alt: "",
  },
] as const;
