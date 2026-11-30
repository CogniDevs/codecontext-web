# ROADMAP — codecontext-web

## Near-Term
- **Output Format Switcher**: Add support for selecting compact wire format alongside XML/Markdown in `control-panel` and `prompt-modal`.
- **Token-Savings Breakdown**: Display per-session and cumulative token/cost savings in the workspace UI (consuming desktop API or WASM metrics).
- **Blast-Radius Tree Highlighting**: Highlight transitive dependencies and callers in `tree-panel` using `trace_dependencies` data.

## Mid-Term
- **Interactive Dependency Graph View**: Add a lightweight canvas/SVG graph view for inspecting module edges and impact radius.
- **Search & Semantic Filter Bar**: Integrate lexical/semantic file filtering directly above `tree-panel` for large repositories.
