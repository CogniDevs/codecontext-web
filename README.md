**English** | [Русский](README.ru.md)

<div align="center">
  <h1 style="border-bottom: none">CodeContext Web</h1>
  <p>Client-side web application that packages local codebases for LLMs (GPT-4o, Claude, DeepSeek, Gemini) via Rust + WebAssembly — zero server uploads.</p>
  <p>
    <a href="https://cognidevs.github.io/codecontext-web/"><img src="https://img.shields.io/badge/Open_Live_App-GitHub_Pages-2ea44f?style=for-the-badge&logo=githubpages&logoColor=white" alt="Open Live Web App" /></a>
    <img src="https://img.shields.io/badge/Engine-Rust_%2B_WASM-DEA584?style=for-the-badge&logo=webassembly&logoColor=white" alt="Rust + WebAssembly" />
    <img src="https://img.shields.io/badge/UI-Angular-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular" />
  </p>
  <p>
    <a href="#features">Features</a> •
    <a href="#operating-modes">Modes</a> •
    <a href="#local-development">Local Dev</a>
  </p>
</div>

Operates entirely client-side: files are never uploaded to an external server. Parsing and AST analysis run locally in the browser via a WebAssembly engine compiled from Rust.

---

## Features

- **Project Scanning**: Open folders via File System Access API or Drag & Drop while preserving directory hierarchy.
- **.gitignore Integration**: Parses `.gitignore` patterns with interactive toggling for individual rules.
- **Artifact Filtering**: Automatically excludes binary files (images, archives, executables) and lock files (`package-lock.json`, `Cargo.lock`).
- **AST Skeletonization**: Replaces function and method bodies with `...` while preserving interfaces, type signatures, and docstrings (via Tree-sitter).
- **Comment Stripping**: Removes single-line and multi-line comments without damaging string literals or templates.
- **Secret Sanitization**: Detects and redacts API keys, tokens, private keys, passwords, and connection strings with Shannon entropy analysis.
- **Token Counting**: Client-side BPE tokenization using the `cl100k_base` vocabulary (`tiktoken`).
- **Import Tracing**: Analyzes and selects local dependencies for chosen source files (Python, TypeScript, JavaScript, C/C++, Rust).
- **Export Options**: Copy context to clipboard, save to file (`.xml` / `.txt`), or export standalone ASCII folder structure.
- **System Prompt Templates**: Custom skill roles and generation guidance formatted with structured XML tags.

---

## Operating Modes

1. **Web (Serverless)**: Runs in the browser on GitHub Pages; parsing and analysis run via WebAssembly (`codecontext-core`).
2. **Desktop (paired with `codecontext-desktop`)**: Connects to the local Rust backend (`/api/*`) inside the desktop webview for direct filesystem access and Git diffing.

---

## Local Development

### Requirements
- Node.js 22+
- npm 10+

### Setup & Run
```bash
# Install dependencies
npm ci

# Start development server (http://localhost:4200)
npm start

# Build production bundle
npm run build
```
