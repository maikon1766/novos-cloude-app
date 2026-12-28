# 📋 Plano do projeto: novos Cloude

_Gerado em 28/12/2026, 05:17:41 — sem IA, lendo os arquivos._

## 📊 Visão geral
| Item | Valor |
|---|---|
| Arquivos | 94 |
| Linhas | 27.022 |
| Telas/páginas | 25 |
| Rotas do backend | 2 |
| Chamadas do app | 3 |
| Tabelas do banco | 0 |
| Variáveis de ambiente | 1 |

**Linguagens:** Imagem (30), HTML (25), JavaScript (24), Imagem SVG (4), Markdown (3), Outros (3), JSON (2), Ícone (2), YAML (1)

## 💡 O que fazer (em ordem)
1. 🧹 Tirar a Replit de 11 arquivo(s) (🏗️ Preparar → Fazer tudo)
2. 🖥️ O projeto tem backend próprio: para funcionar fora da Replit ele precisa ficar ligado num servidor (Render, Railway, Vercel) ou virar funções
3. 🔐 Criar um .env.example com: TESTE_SAIR (os valores você coloca no servidor, nunca no código)
4. 📝 Criar um README.md explicando como rodar
5. 🚫 Criar .gitignore (não mandar node_modules ao GitHub)

## 🚀 Por onde começa
- `index.html`

## 📱 Telas e páginas
| Endereço | Arquivo |
|---|---|
| `🧪 Testador de JS Modulado.html` | 🧪 Testador de JS Modulado.html |
| `AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html` | AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html |
| `Cesta-de-Ideias-22-12-D.html` | Cesta-de-Ideias-22-12-D.html |
| `Comparador-de-Versoes.html` | Comparador-de-Versoes.html |
| `conversor imagem.html` | conversor imagem.html |
| `Dashboard.html` | Dashboard.html |
| `Debug Visual.html` | Debug Visual.html |
| `Faxina-SK (1)_corrigido.html` | Faxina-SK (1)_corrigido.html |
| `ferramentas/hub.html` | ferramentas/hub.html |
| `GerarAPK.html` | GerarAPK.html |
| `hub.html` | hub.html |
| `index.html` | index.html |
| `Kit-Receitas-SK.html` | Kit-Receitas-SK.html |
| `Laboratorio-HTML (5).html` | Laboratorio-HTML (5).html |
| `map 22 (3) (2).html` | map 22 (3) (2).html |
| `Medidor de Imagem.html` | Medidor de Imagem.html |
| `Montador-de-Receita.html` | Montador-de-Receita.html |
| `Montador-SK.html` | Montador-SK.html |
| `preparador.html` | preparador.html |
| `projeto_unificado.html` | projeto_unificado.html |
| `Pwa 1bu.html` | Pwa 1bu.html |
| `Testador-APIs (2).html` | Testador-APIs (2).html |
| `Testador-APIs.html` | Testador-APIs.html |
| `Validador Código e Api.html` | Validador Código e Api.html |
| `Virar-App.html` | Virar-App.html |

## 🖥️ Rotas do backend
| Método | Rota | Arquivo |
|---|---|---|
| USE | `/api/x` | ferramentas/testador-apis-2.js |
| USE | `/api/x` | ferramentas/testador-apis.js |

## 📡 O que o app pede ao servidor
| Método | Endereço | Onde |
|---|---|---|
| GET | `/proxy/ia` | ferramentas/projeto-unificado.js |
| GET | `/pc/verificar` | ferramentas/projeto-unificado.js |
| POST | `/pc/preparar-exe` | ferramentas/projeto-unificado.js |

## 🔌 O que falta no backend
✅ Tudo que o app chama tem rota no projeto (ou o app não usa servidor).

## 🗄️ Banco de dados
_Nenhuma tabela encontrada._

## 🔐 Variáveis de ambiente (configurar no servidor)
- `TESTE_SAIR`

_Só os nomes. Os valores (chaves, senhas) nunca vão no código nem no GitHub._

## 🤖 IA usada
- api.openai.com
- api.groq.com
- openrouter.ai
- generativelanguage.googleapis.com
- api.anthropic.com

## 🌐 Serviços de fora que ele acessa
- api.anthropic.com
- api.deepseek.com
- api.exemplo.com
- api.github.com
- api.groq.com
- api.mistral.ai
- api.openai.com
- api.perplexity.ai
- api.x.ai
- bugzilla.mozilla.org
- cdn.jsdelivr.net
- cdn.tailwindcss.com
- cdnjs.cloudflare.com
- corsproxy.io
- en.wikipedia.org
- esm.sh
- expo.dev
- fonts.googleapis.com
- generativelanguage.googleapis.com
- git-scm.com
- github.com
- google.serper.dev
- laboratorio-html.local
- marijnhaverbeke.nl
- nodejs.org
- openapi.monica.im
- openrouter.ai
- raw.github.com
- raw.githubusercontent.com
- stuartk.com
- stuk.github.io
- tc39.es
- unpkg.com
- www.ecma-international.org

## 🧹 Arquivos com coisa da Replit
- ferramentas/ai-studio-27-12-a-1-limpo-limpo-unico.js
- ferramentas/debug-visual.js
- ferramentas/faxina-sk-1-corrigido.js
- ferramentas/kit-receitas-sk.js
- ferramentas/laboratorio-html-5.js
- ferramentas/projeto-unificado.js
- ferramentas/service-worker.js
- ferramentas/testador-apis-2.js
- ferramentas/testador-apis.js
- ferramentas/validador-codigo-e-api.js
- service-worker.js

## 🔁 Roteiro para recriar fora da Replit
1. Importar o projeto no Mini SK e tocar em 🏗️ Preparar → ✅ Fazer tudo (tira a Replit, cria os arquivos que faltam).
2. Backend: escolher onde ele vai ficar ligado (Render/Railway grátis) — ou pedir à IA para transformar as rotas em funções do Netlify/Vercel, usando a tabela "O que falta no backend".
3. Variáveis: cadastrar 1 variável(is) no servidor (lista acima).
4. Testar a prévia; se der erro, 🤖 Mandar os erros para a IA.
5. App: 📲 Instalável (PWA), 📦 APK ou 🖥️ Desktop (.exe) pelo 🏗️ Preparar.

## 🌳 Árvore de arquivos
```
├─ 📁 .github/
│  └─ 📁 workflows/
│     └─ apk.yml
├─ 📁 ferramentas/
│  ├─ 📁 icons/
│  │  ├─ apple-touch-icon.png
│  │  ├─ icon-128.png
│  │  ├─ icon-144.png
│  │  ├─ icon-152.png
│  │  ├─ icon-16.png
│  │  ├─ icon-180.png
│  │  ├─ icon-192.png
│  │  ├─ icon-32.png
│  │  ├─ icon-384.png
│  │  ├─ icon-48.png
│  │  ├─ icon-512.png
│  │  ├─ icon-72.png
│  │  ├─ icon-96.png
│  │  ├─ icon.svg
│  │  ├─ maskable-192.png
│  │  ├─ maskable-512.png
│  │  └─ maskable.svg
│  ├─ ai-studio-27-12-a-1-limpo-limpo-unico.js
│  ├─ cesta-de-ideias-22-12-d.js
│  ├─ COMO-FUNCIONA.md
│  ├─ comparador-de-versoes.js
│  ├─ conversor-imagem.js
│  ├─ dashboard.js
│  ├─ debug-visual.js
│  ├─ favicon.ico
│  ├─ faxina-sk-1-corrigido.js
│  ├─ gerarapk.js
│  ├─ hub.html
│  ├─ hub.webmanifest
│  ├─ kit-receitas-sk.js
│  ├─ laboratorio-html-5.js
│  ├─ map-22-3-2.js
│  ├─ medidor-de-imagem.js
│  ├─ montador-de-receita.js
│  ├─ montador-sk.js
│  ├─ ordem.txt
│  ├─ preparador.js
│  ├─ projeto-unificado.js
│  ├─ pwa-1bu.js
│  ├─ service-worker.js
│  ├─ testador-apis-2.js
│  ├─ testador-apis.js
│  ├─ testador-de-js-modulado.js
│  ├─ validador-codigo-e-api.js
│  └─ virar-app.js
├─ 📁 icons/
│  ├─ apple-touch-icon.png
│  ├─ icon-128.png
│  ├─ icon-144.png
│  ├─ icon-152.png
│  ├─ icon-16.png
│  ├─ icon-180.png
│  ├─ icon-192.png
│  ├─ icon-32.png
│  ├─ icon-384.png
│  ├─ icon-48.png
│  ├─ icon-512.png
│  ├─ icon-72.png
│  ├─ icon-96.png
│  ├─ icon.svg
│  ├─ maskable-192.png
│  ├─ maskable-512.png
│  └─ maskable.svg
├─ 🧪 Testador de JS Modulado.html
├─ AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html
├─ apk.config.json
├─ Cesta-de-Ideias-22-12-D.html
├─ Comparador-de-Versoes.html
├─ conversor imagem.html
├─ Dashboard.html
├─ Debug Visual.html
├─ favicon.ico
├─ Faxina-SK (1)_corrigido.html
├─ GerarAPK.html
├─ hub.html
├─ hub.webmanifest
├─ index.html
├─ Kit-Receitas-SK.html
├─ Laboratorio-HTML (5).html
├─ manifest.json
├─ map 22 (3) (2).html
├─ Medidor de Imagem.html
├─ Montador-de-Receita.html
├─ Montador-SK.html
├─ PLANO.md
├─ preparador.html
├─ projeto_unificado.html
├─ Pwa 1bu.html
├─ RECEITA.md
├─ service-worker.js
├─ Testador-APIs (2).html
├─ Testador-APIs.html
├─ Validador Código e Api.html
└─ Virar-App.html
```
