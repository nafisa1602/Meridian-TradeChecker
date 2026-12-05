# Meridian TradeChecker

Checks export papers (LC, invoice, packing list, EXP, Bond Licence) for Bangladesh garment exporters before they go to the bank or customs. English / বাংলা.

## Run

```bash
npm install
npm run dev        # website on :5173
npm test           # Trade Cat script tests (node --test)
npm run build      # type-check + production build
```

**Trade Cat is a scripted chat helper.** It answers with keyword rules
(`src/features/trade-cat/scriptedAgent.ts`) and moves the website through the same actions as the buttons.

## Pages

| Route | Page |
|---|---|
| `/` | Home: hero, key facts, why it matters, call to action |
| `/how-it-works` | 3-step flow, who it's for (`#who`) |
| `/what-we-check` | Common problems (`#problems`), the 3 checks (`#checks`) |
| `/check` | Start a check: sample shipment or upload |
| `/check/upload` · `/check/verdict` · `/check/inspect` · `/check/approve` | The check workflow |
| `/sign-in` · `/sign-up` | Account pages (demo accounts: kept in this browser tab only, nothing sent or saved). Demo login: `demo@meridian.demo` / `demo1234` or the "Use demo account" button |
| `/dashboard` | Signed-in home: greeting, Start a check, your shipments |
| `/shipments/:id` | Details of a past approved shipment (signed-in only) |
| `/settings` | Profile, company, preferences, security (signed-in only) |

## Folder structure

```
src/
  main.tsx, App.tsx     entry + routes
  layout/               shared Layout: header + mega-menu nav, footer, Trade Cat
  pages/                one file per route
  components/           shared UI (page header, harbour scene, link helper)
  features/check/       check workflow screens (upload, verdict, inspector, approval)
  features/auth/        sign-in/up form field, validation (+ tests), return-to helper
  features/trade-cat/   chat UI, runAgent.ts (turn runner), scriptedAgent.ts (keyword rules),
                        agentTypes.ts (message shapes), attachments
  context/              app state: language, demo account (AuthContext), Trade Cat open/close, check flow + website actions
  i18n/                 copy.ts (workflow copy), siteCopy.ts (site/page copy), EN + বাংলা
  data/                 sample shipment A-0142 seed data
  styles/               index.css (design system), pages.css (site pages)
```

## AI tools and outside tools used

Listed as required by the Aethermind 2026 rulebook (section 7.2).

**AI tools used to help write code and docs**

| Tool | Used for |
|---|---|
| [Claude Code](https://claude.com/claude-code) (Anthropic) | Helped write and review frontend code, tests and documentation |
| agy (Google Antigravity) | Helped write and review frontend code |

All code was reviewed and is understood by the team. No AI-generated images, video or audio are used in this project.

**Open-source libraries and outside services**

| Tool | Licence | Used for |
|---|---|---|
| [React](https://react.dev) + React DOM | MIT | UI |
| [React Router](https://reactrouter.com) | MIT | Page routes |
| [Vite](https://vite.dev) + @vitejs/plugin-react | MIT | Dev server and build |
| [TypeScript](https://www.typescriptlang.org) | Apache-2.0 | Type checking |
| [lucide-react](https://lucide.dev) | ISC | Icons |
| [Google Fonts](https://fonts.google.com) (DM Serif Display, JetBrains Mono, Noto Sans Bengali, Plus Jakarta Sans) | OFL | Fonts |
