---
name: dual-runtime-ui
description: Checklist for codecontext-web changes covering browser-WASM vs desktop loopback API parity and strict model synchronization.
---

# Dual-Runtime UI & Contract Sync

1. **Dual-runtime parity**: Route platform-dependent calls through `platform.service.ts` so both browser-WASM (`wasm.service.ts`) and desktop loopback API (`api.service.ts`) paths work.
2. **Contract sync**: Keep `src/app/core/models/` and `src/codecontext_core.d.ts` aligned with `codecontext-core` serialization structs.
3. **Browser verification**: For UI/DOM or WASM runtime bugs, use Playwright / Chrome DevTools MCP (or a built-in browser agent) rather than guessing layout or console state.
4. **Build check**: Run `npm run build` before committing.
