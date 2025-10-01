# GlowBack (Supabase + Vite + React + Tailwind)

Um app de bem-estar pós-parto focado em consistência, energia e progresso diário. Construído com React + TypeScript, Vite, Tailwind CSS e Supabase (Auth, Postgres, RLS e Migrations).

## Sumário
- Visão geral
- Stack e estrutura
- Requisitos
- Configuração do ambiente
- Comandos
- Banco de dados (Supabase)
- Fluxos principais
- Troubleshooting (Auth/Supabase)
- Scripts úteis

## Visão geral
- Onboarding coleta dados de perfil (altura, peso, objetivos, etc.) e cria um registro em `user_profiles`.
- Desafio de 21 dias com progresso diário (mindset e treino) salvo em `daily_progress`.
- Hidratação e histórico de peso salvos em `water_intake` e `weight_history`.
- Autenticação via Supabase Auth (email/senha). Senhas são criptografadas pelo próprio serviço.

## Stack e estrutura
- Frontend: React + TypeScript + Vite + Tailwind
- State/context: React Context + hooks customizados
- Backend: Supabase (Auth + Postgres + RLS + Migrations)
- Pasta principal:
  - `src/` código do app
  - `supabase/migrations/` migrações SQL
  - `src/lib/supabase.ts` cliente e tipos

## Requisitos
- Node 18+
- npm 9+
- Conta e projeto no Supabase

## Configuração do ambiente
Crie um arquivo `.env.local` na raiz com:

```
VITE_SUPABASE_URL=https://<PROJECT_REF>.supabase.co
VITE_SUPABASE_ANON_KEY=<ANON_KEY>
```

Reinicie o servidor após alterar as envs.

## Comandos
- Desenvolvimento:
  - `npm install`
  - `npm run dev` (Vite em modo dev)
- Build:
  - `npm run build`
  - `npm run preview`

## Banco de dados (Supabase)
- Linking do projeto (CLI):
  - `npx supabase link --project-ref <PROJECT_REF>`
- Aplicar migrações:
  - `npx supabase db push`
- Migrações estão em `supabase/migrations/` e incluem:
  - `user_profiles`: dados de perfil do usuário (RLS por `auth.uid() = id`)
  - `daily_progress`: progresso de mindset/workout por dia
  - `water_intake`: ingestão de água diária
  - `weight_history`: histórico de peso
  - `user_auth_events`: auditoria de eventos de auth (sign_in/sign_up/sign_out)

## Fluxos principais
- Auth (`src/hooks/useSupabaseAuth.ts`): login/cadastro/logout e registro em `user_auth_events`.
- Perfil (`src/hooks/useUserProfile.ts`): busca/criação/atualização do perfil. Leitura usa `.maybeSingle()` para evitar 406 quando não há linha.
- Progresso diário (`src/hooks/useDailyProgress.ts`): `upsert` por (user_id, day).
- Hidratação (`src/hooks/useWaterIntake.ts`): meta diária com `upsert` por (user_id, intake_date).
- UI principal: `src/components/MainApp.tsx` (abas Home/Challenge/Workouts/Meals/Progress/Boost).

## Troubleshooting (Auth/Supabase)
- 400 em `grant_type=password`:
  - Verifique `.env.local` (`VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`).
  - Authentication → Providers: habilite Email e permita signups.
  - Authentication → URL Configuration: defina `Site URL` (ex.: `http://localhost:5173`) e Redirect URLs.
  - Senha precisa ter 6+ caracteres.
- 406 ao buscar tabelas:
  - Use `.maybeSingle()` para selects que podem não retornar linha.
  - Verifique RLS: políticas devem usar `auth.uid()`.

## Scripts úteis
- Limpar usuários de teste (somente ambiente de desenvolvimento!):
  - Pelo Studio: SQL `delete from auth.users;`
- Rodar dev server em segundo plano (em algumas integrações): `npm run dev`

## Licença
Uso interno/educacional. Adapte conforme as necessidades do seu projeto.
