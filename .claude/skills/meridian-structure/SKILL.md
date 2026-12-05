---
name: meridian-structure
description: Folder layout and coding rules for the Meridian TradeChecker frontend (Vite + React Router + TypeScript, Meridian 2.0 structure). Use before adding a page, route, component, context, copy string, Trade Cat tool or data file, or when moving code around in src/.
---

# Meridian frontend structure

This follows the Meridian 2.0 layout the team built. Grow it from here, adding a folder only when something needs it.

```
src/
├── main.tsx                 # entry: global styles, then <App />
├── App.tsx                  # providers + <Routes> (every route is registered here)
├── layout/                  # Layout (header, mega-menu nav, footer, Trade Cat on every page)
├── pages/                   # one file per route: HomePage, HowItWorksPage, WhatWeCheckPage,
│                            #   CheckPage, CheckStepPage (/check/:step), NotFoundPage
├── components/              # shared UI used by 2+ pages (PageHeader, PaperHarborScene, SiteLinkItem)
├── features/
│   ├── check/               # workflow screens: UploadBatch, VerdictDashboard, DocumentInspector, ApprovalGate
│   └── trade-cat/           # chat UI, runAgent.ts, scriptedAgent.ts (+ tests), agentTypes.ts, attachments.ts
├── context/                 # app-wide state: LanguageContext, TradeCatContext, CheckFlowContext
├── i18n/                    # copy.ts (workflow copy), siteCopy.ts (site/page copy), EN + বাংলা
├── data/                    # sample shipment A-0142 seed data
└── styles/                  # index.css (design system), pages.css (site pages), motion.css (Material motion)
```

## Rules

1. **Pages compose, features do the work.** `pages/` put together `features/` and `components/`. Features never import pages or `layout/`, and one feature never imports another feature's internals.
2. **App-wide state lives in `context/`.** Screens read it through the hooks (`useLanguage`, `useTradeCat`, `useCheckFlow`). Don't pass the same state down through many props.
3. **All user-facing text goes through `i18n/`.** Workflow screens use `copy.ts` and site pages use `siteCopy.ts`, always in both `en` and `bn`. Use plain words for factory owners. In Bangla, keep the forms "LC (Letter of Credit)" and "HS Code (Harmonized Code)".
4. **A new route means one file in `pages/`, registered in `App.tsx`.** Navigate with `<Link>`, not scroll-to-section. Layout handles `#hash` scrolling.
5. **Trade Cat is for signed-in users only** (guests are sent to sign in by `openChat`). **It acts only through tools.** Website actions go through `CheckFlowContext.executeAppTool`, and the app state is described by `getAppState`. Trade Cat never approves; only the owner's button does.
6. **Import files directly.** Don't add barrel `index.ts` files.
7. **Trade Cat replies come from keyword rules in `scriptedAgent.ts`.** Its tests run with `npm test`.
8. **No `rotate()` transforms anywhere** (a team design decision). Swap icons instead.
9. **Motion follows Material and lives in one place.**
   - Use the tokens in `styles/motion.css` (`--ease-standard`, `--ease-decel`, `--ease-spring`, `--dur-short/medium/long`, `--stagger`).
   - Ripples are switched off for now (`components/ripple.ts` is kept but not installed in `main.tsx`).
   - Trade Cat size changes go through `morph()` in `TradeCatContext` (View Transitions).
   - Every animation needs a `prefers-reduced-motion` off switch.
