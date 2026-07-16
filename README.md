# NGOLA CODE — Website Institucional + Painel Administrativo

Site institucional da NGOLA CODE, construído com Next.js 14 (App Router),
TypeScript, Tailwind CSS, Framer Motion e um backend completo em Supabase
(autenticação, base de dados e storage de imagens).

## Stack

- **Next.js 14** (App Router, Server Actions, Server Components)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion** (animações)
- **Lucide React** (ícones)
- **next-themes** (modo claro/escuro)
- **Supabase** — Auth (login do administrador), Postgres (projetos e
  mensagens de contacto) e Storage (imagens dos projetos)

## 1. Configurar o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. Vá a **SQL Editor** e execute o ficheiro [`supabase/schema.sql`](./supabase/schema.sql)
   deste repositório. Isto cria:
   - a tabela `projects` (nome, descrição, tecnologias, imagem, link do
     projeto, link do GitHub);
   - a tabela `contact_messages` (nome, email, telefone, mensagem);
   - as políticas de **Row Level Security** (leitura pública dos projetos,
     escrita apenas para administradores autenticados; envio público de
     mensagens, leitura apenas para administradores);
   - o bucket de Storage `project-images` (público para leitura).
3. Vá a **Authentication > Users > Add user** e crie manualmente o email e
   a palavra-passe do administrador. Não existe registo público — apenas
   login — por isso a conta tem de ser criada aqui.
4. Vá a **Project Settings > API** e copie:
   - `Project URL`
   - `anon public key`

## 2. Configurar as variáveis de ambiente

Copie `.env.local.example` para `.env.local` e preencha:

```bash
cp .env.local.example .env.local
```

```
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-public
```

## 3. Executar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) para o site público e
[http://localhost:3000/admin/login](http://localhost:3000/admin/login) para
o painel administrativo.

## Estrutura do projeto

```
app/
  page.tsx                        Home
  servicos/page.tsx                Serviços
  projetos/page.tsx                 Projetos (busca do Supabase)
  projetos/[slug]/page.tsx           Detalhe do projeto (rota dinâmica)
  contacto/page.tsx                  Contacto (grava no Supabase)
  contacto/actions.ts                 Server Action do formulário de contacto
  admin/
    login/page.tsx                    Login do administrador
    actions.ts                         Server Actions de autenticação
    dashboard/
      layout.tsx                       Layout do painel (sidebar + topbar)
      page.tsx                         Visão geral / estatísticas
      projetos/page.tsx                 Listagem de projetos (admin)
      projetos/novo/page.tsx             Criar projeto
      projetos/[id]/page.tsx              Editar projeto
      projetos/actions.ts                  CRUD + upload de imagem
      mensagens/page.tsx                   Mensagens de contacto recebidas
      mensagens/actions.ts                  Marcar como lida / eliminar
components/
  ui/                               Componentes de baixo nível (Button, Container, ...)
  sections/                        Secções de página (Hero, About, CTA, ...)
  admin/                            Componentes do painel administrativo
  projects/                        ProjectCard (site público)
  contact/                          Formulário de contacto
lib/
  supabase/                        Clientes Supabase (browser, server, middleware)
  queries/                         Funções de leitura (projetos, mensagens)
  data.ts                          Dados estáticos dos Serviços
  utils.ts                         cn(), slugify(), formatDate(), parseTechList()
supabase/
  schema.sql                       Schema SQL completo (tabelas, RLS, storage)
types/
  database.ts                      Tipos gerados manualmente para o Supabase
middleware.ts                      Protege as rotas /admin/dashboard/*
```

## Funcionalidades do painel administrativo

Depois de iniciar sessão em `/admin/login`, o administrador pode:

- **Ver estatísticas** (total de projetos, mensagens recebidas/por ler);
- **Adicionar projetos** com nome, descrição, tecnologias, imagem (upload
  para o Supabase Storage), link do projeto e link do GitHub;
- **Editar projetos** existentes (o upload de uma nova imagem substitui a
  anterior; se não enviar imagem nova, mantém-se a atual);
- **Eliminar projetos** (com confirmação);
- **Consultar e gerir as mensagens** enviadas pelo formulário de contacto
  (marcar como lida/não lida, eliminar).

As rotas `/admin/dashboard/*` estão protegidas pelo `middleware.ts` — sem
sessão válida, o utilizador é redirecionado para `/admin/login`.

## Deploy na Vercel

1. Suba o código para um repositório Git (GitHub, GitLab ou Bitbucket).
2. Em [vercel.com](https://vercel.com), clique em **Add New > Project** e
   importe o repositório.
3. Em **Environment Variables**, adicione:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Clique em **Deploy**. O Next.js 14 (App Router) é totalmente suportado
   pela Vercel sem configuração adicional.
5. Após o deploy, aceda a `https://SEU-DOMINIO/admin/login` com a conta de
   administrador criada no passo 1 da configuração do Supabase.

Nenhuma alteração de código é necessária entre ambiente local e produção —
apenas as variáveis de ambiente do Supabase.

## Progresso

### ✅ Concluído
- Site institucional completo: Home, Serviços, Projetos, Projeto (detalhe),
  Contacto
- Navbar, Footer, tema claro/escuro, animações com Framer Motion
- Backend Supabase: tabelas `projects` e `contact_messages`, Row Level
  Security, Storage de imagens
- Autenticação do administrador (Supabase Auth) com rotas protegidas por
  middleware
- Painel administrativo completo: CRUD de projetos com upload de imagem,
  gestão de mensagens de contacto
- Projeto pronto para deploy na Vercel
