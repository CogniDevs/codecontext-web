# AGENTS.md — codecontext-web

## Overview
Angular 22 (`TypeScript 6`) web frontend for CodeContext. Operates both as a standalone WASM-powered web client (via `codecontext_core.d.ts` and `wasm.service.ts`) and as the embedded UI (`dist_ui`) served by `codecontext-desktop`.

## Repository Layout
- `src/app/core/models/` — domain interfaces (`api.model.ts`, `git.model.ts`, `prompt.model.ts`, `settings.model.ts`, `tree.model.ts`).
- `src/app/core/services/` — application state and integrations (`api.service.ts`, `file-system.service.ts`, `platform.service.ts`, `state.service.ts`, `theme.service.ts`, `wasm.service.ts`).
- `src/app/core/utils/` — constants and type guards.
- `src/app/layouts/` — shell layout (`header`, `footer`, `workspace-layout`).
- `src/app/view/` — feature views and components (`tree-panel`, `control-panel`, `paths-panel`, `prompt-modal`, `settings-modal`, `file-icon`).
- `src/codecontext_core.d.ts` — TypeScript declarations for `codecontext-core` WASM bindings.

## Commands
- Dev server: `npm start`
- Production build: `npm run build`
- Watch build: `npm run watch`

## Engineering Rules
- **Dual-runtime compatibility**: Keep features working in both browser-WASM mode (`wasm.service.ts`) and desktop loopback API mode (`api.service.ts`) via `platform.service.ts`.
- **Strict typing**: Keep `src/app/core/models/` and `src/codecontext_core.d.ts` synchronized with `codecontext-core` serialization structs.
- **Commit discipline**: English Conventional Commits (`feat(scope): ...`, `fix(scope): ...`, `docs(scope): ...`). Zero emojis in commits, code, and docs.

## Tooling & MCP
- **CLI-first**: Verify changes with `npm run build`.
- **Proactive MCP offer**: For Angular 22, TypeScript 6, or WebAssembly APIs, use `Context7` if connected or proactively offer connecting it. For live UI/DOM, layout, or console debugging, proactively offer Playwright / Chrome DevTools MCP (or a built-in browser agent) instead of blind code reading.
