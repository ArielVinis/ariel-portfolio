# Conteúdo do portfólio — inventário de campos

Documento de referência com todos os textos da UI, origem no currículo e ideias de expansão.

**Site:** https://ariel.francetech.com.br
**Fonte de verdade no código:** [`src/content/profile.ts`](../src/content/profile.ts)  
**Currículo base:** `Dev_Ariel_Vinicius_Franca.docx`

---

## 1. Identidade e SEO

| Campo              | Valor                                                                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nome completo      | Ariel Vinicius França                                                                                                                                     |
| Nome curto         | Ariel                                                                                                                                                     |
| Nome de exibição   | Ariel França                                                                                                                                              |
| Título             | Desenvolvedor Full Stack                                                                                                                                  |
| Headline (linha 1) | Full stack · foco em back-end                                                                                                                             |
| Headline (linha 2) | Node · Java · TypeScript                                                                                                                                  |
| Tagline            | Projeto e construo APIs e sistemas do banco à interface — SaaS multi-tenant, CRM e IA.                                                                    |
| Local              | Florianópolis / SC                                                                                                                                        |
| E-mail             | france.dev@outlook.com                                                                                                                                    |
| Telefone           | +55 (48) 9 9900-1799                                                                                                                                      |
| LinkedIn           | https://linkedin.com/in/arielvinis                                                                                                                        |
| GitHub             | https://github.com/ArielVinis                                                                                                                             |
| URL do site        | https://ariel.francetech.com.br                                                                                                                           |
| Foto               | `/profile.jpeg`                                                                                                                                           |
| OG image           | `/og-image.png` (banner LinkedIn)                                                                                                                         |
| Meta description   | Portfólio de Ariel Vinicius França — desenvolvedor full stack com Java/Spring Boot, Node.js e React/Next.js, construindo produtos em produção desde 2024. |
| Locale             | `pt_BR` / `lang="pt-BR"`                                                                                                                                  |

**Origem:** cabeçalho e PERFIL do currículo; URL confirmada pelo autor.

---

## 2. Navegação e acessibilidade

| Campo         | Texto PT-BR                  |
| ------------- | ---------------------------- |
| Aria nav      | Principal                    |
| Início        | Início                       |
| Projetos      | Projetos                     |
| Sobre         | Sobre                        |
| Tema claro    | Mudar para tema claro        |
| Tema escuro   | Mudar para tema escuro       |
| Alternar tema | Alternar tema                |
| Skip link     | Ir para o conteúdo principal |

---

## 3. Hero

| Campo        | Texto                                                                                  |
| ------------ | -------------------------------------------------------------------------------------- |
| Saudação     | Olá, eu sou Ariel                                                                      |
| Headline     | Full stack · foco em back-end / Node · Java · TypeScript                               |
| Subtexto     | Projeto e construo APIs e sistemas do banco à interface — SaaS multi-tenant, CRM e IA. |
| CTA contato  | Contato                                                                                |
| CTA trabalho | Ver meu trabalho                                                                       |
| Alt da foto  | Retrato profissional de Ariel Vinicius França                                          |

**Origem:** subtítulo TECH + PERFIL do DOCX, adaptados para hero.

---

## 4. Sobre (`/about`)

| Campo       | Texto                                                                                                                                                                                                    |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Título meta | Sobre                                                                                                                                                                                                    |
| Saudação    | Olá! Eu sou **Ariel Vinicius França**.                                                                                                                                                                   |
| Parágrafo 1 | Desenvolvedor full stack com foco em back-end. Projeto e construo APIs e sistemas do banco de dados à interface, com experiência em SaaS multi-tenant em produção, integrações com CRM e recursos de IA. |
| Parágrafo 2 | Desde 2024 atuo em ferramentas internas e projetos próprios, incluindo um SaaS multi-tenant em produção, uma API vendida comercialmente e diversas automações e integrações.                             |
| Parágrafo 3 | Atualmente desenvolvo APIs e backend para a Roxo, empresa americana de tradução de documentos — Node.js e TypeScript, com CRM, IA, Astro, Redis e AWS.                                                   |

**Origem:** About do LinkedIn (out/2026) + experiência Roxo.

### Experiência

| Empresa                          | Cargo                              | Período             |
| -------------------------------- | ---------------------------------- | ------------------- |
| Roxo — Document Translation      | Software Engineer                  | Out 2026 – presente |
| AG TaxTech                       | Assistente — Inovação e Tecnologia | Set 2025 – Ago 2026 |
| Maffezzolli Soluções Financeiras | Desenvolvedor Full Stack           | Mar 2025 – Jul 2025 |
| Projetos próprios                | Desenvolvedor Full Stack           | 2024 – presente     |

UI: título **Experiência**; **Mostrar menos** / **Mostrar mais N**.

### Formação

| Instituição | Detalhe                               | Período           |
| ----------- | ------------------------------------- | ----------------- |
| Anhanguera  | Análise e Desenvolvimento de Sistemas | Concluído 06/2026 |
| Idiomas     | Inglês avançado · Espanhol avançado   | Atual             |

### Skills (“O que eu faço”)

- APIs e sistemas full stack
- Foco em back-end
- Node.js, NestJS e Fastify
- Java e Spring Boot
- Python e FastAPI
- React, Next.js e Astro
- PostgreSQL, Redis e AWS
- Integrações CRM e IA
- Vitest, JUnit e Playwright
- Clean Code, SOLID e DDD

### Stack (chips físicos)

TypeScript, Java, Python, Node.js, NestJS, Fastify, Spring Boot, FastAPI, React, Next.js, Astro, PostgreSQL, Redis, AWS, Docker, GitHub.

---

## 5. Projetos

| Campo UI               | Texto                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------- |
| Seção home — título    | Meus projetos                                                                         |
| Seção home — subtítulo | De SaaS multi-tenant a APIs Spring e PWAs — um recorte do que já foi para produção.   |
| Página — título        | Trabalho recente                                                                      |
| Página — subtítulo     | Produtos em produção, APIs comercializadas e projetos que entreguei de ponta a ponta. |
| CTA                    | Ver todos os projetos                                                                 |

### Cards

1. **Roxo** — APIs/backend (Node, TypeScript, Astro, Redis, AWS, CRM, IA)
2. **Movi** — SaaS multi-tenant clínicas (produção) · link movi-clinicas.francetech.com.br
3. **MasterSys** — API Spring vendida (escolas de luta)
4. **Maffezzolli** — antecipação de FGTS (Rails + Next.js, J17Bank/Uy3)
5. **France Barbershop** — PWA de agendamento
6. **LIA · AG TaxTech** — ferramentas internas (~22 mil CNPJs/mês)
7. **Escolinha de Futebol** — voluntário Java/Spring

Imagens atuais: placeholders SVG em `/public/projects/` (trocar por screenshots reais quando houver).

---

## 6. Contato

| Campo       | Texto                                                         |
| ----------- | ------------------------------------------------------------- |
| Título      | Vamos conversar                                               |
| Corpo       | Aberto a novos projetos, ideias e oportunidades. É só chamar. |
| CTA         | Contato / Ver projetos                                        |
| Aria e-mail | E-mail copiado / Copiar {email} / Mostrar e-mail              |
| Sociais     | E-mail, LinkedIn, GitHub                                      |
| Rodapé      | 2026 © Feito com Next.js · Por Ariel França                   |

**Nota:** o banner LinkedIn traz e-mail antigo (`ariel.franca@hotmail.com`) — **não** usado no site; contato oficial é `france.dev@outlook.com`.

---

## 7. Mapeamento currículo → campos

| Seção do currículo                                            | Onde aparece no site                   |
| ------------------------------------------------------------- | -------------------------------------- |
| Cabeçalho (nome, subtítulo, contato)                          | Hero, metadata, contato, footer        |
| PERFIL                                                        | About (3 parágrafos) + tagline do hero |
| TECH STACK                                                    | Skills + Stack chips                   |
| EXPERIÊNCIA / projetos Movi, MasterSys, Barbershop, Escolinha | Experience + Projects                  |
| Roxo (APIs, CRM, IA, Astro, Redis, AWS)                       | Experience + card Roxo                 |
| AG TaxTech / LIA / HubSpot                                    | Experience + card LIA                  |
| Maffezzolli                                                   | Experience + card Maffezzolli          |
| FORMAÇÃO                                                      | Education                              |
| IDIOMAS                                                       | Education (linha Idiomas)              |

---

## 8. Ideias do que mais podemos colocar

Prioridade sugerida para próximas iterações (fora do escopo já entregue):

1. **Screenshots reais** dos produtos (Movi, Barbershop, MasterSys) no lugar dos SVGs.
2. **Página `/curriculo`** com PDF para download + versão online.
3. **Case studies** por projeto (problema → stack → resultado / métricas).
4. **Seção “Como trabalho com IA”** — Cursor, skills, hooks, revisão crítica de código.
5. **Formulário de contato** (ex.: Resend) além do copiar e-mail.
6. **Blog / notas técnicas** curtas (integrações, multi-tenant, Spring).
7. **Toggle EN** (i18n) para candidaturas internacionais.
8. **Favicon / ícones PWA** gerados a partir da marca France Tech.
9. **Página “Disponível para oportunidades”** com stack e gaps honestos.
10. **Testimonials** ou métricas honestas (LIA 22k CNPJs/mês; FGTS ~500 clientes/dia).
11. **Segunda foto** para o morph do hero (hoje usa a mesma no hover).
12. **TPS.AI / clothing-stock / france-tech** como projetos extras se quiser volume.

---

_Gerado na localização PT-BR do portfólio · set/2026._
