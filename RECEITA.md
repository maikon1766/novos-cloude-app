# 🧬 Receita para recriar: Virar App (PWA instalável)

_Gerada sem IA, lendo 94 arquivo(s). Serve para remontar este app como HTML modular — com qualquer IA, um arquivo por vez._

## 1. O que é

- **Nome:** Virar App (PWA instalável)
- **Partes de código:** 47 (25 tela, 22 logica, 0 servidor, 0 dados, 0 estilo)
- **Tem servidor (rotas /api):** não — dá para ser só HTML
- **Peças de fora (bibliotecas):** ${m[1]}, )
  );
  const comDep = lista.filter(a =>
    a.conteudo.includes(, )\n  );\n  const comDep = lista.filter(a =>\n    a.conteudo.includes(, )\n  );\n  return [...semDep, ...comDep];\n}\n<\, electron, fs, http, path, react, react-dom, …

## 2. Estrutura modular proposta

```
index.html            ← a página; chama os módulos NA ORDEM
css/app.css           ← o visual
js/00-core.js         ← a "locomotiva": cria window.APP (registrar, guardar, avisar)
js/10-ai-studio-27-12-a-1-limpo-limp.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de AI-Studio-27-1 (era ferramentas/ai-studio-27-12-a-1-limpo-limpo-unico.js)
js/15-cesta-de-ideias-22-12-d.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Cesta-de-Ideia (era ferramentas/cesta-de-ideias-22-12-d.js)
js/20-comparador-de-versoes.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Comparador-de- (era ferramentas/comparador-de-versoes.js)
js/25-conversor-imagem.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de conversor imag (era ferramentas/conversor-imagem.js)
js/30-dashboard.js    ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Dashboard.html (era ferramentas/dashboard.js)
js/35-debug-visual.js ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Debug Visual.h (era ferramentas/debug-visual.js)
js/40-faxina-sk-1-corrigido.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Faxina-SK (1)_ (era ferramentas/faxina-sk-1-corrigido.js)
js/45-gerarapk.js     ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de GerarAPK.html  (era ferramentas/gerarapk.js)
js/50-kit-receitas-sk.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Kit-Receitas-S (era ferramentas/kit-receitas-sk.js)
js/55-laboratorio-html-5.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Laboratorio-HT (era ferramentas/laboratorio-html-5.js)
js/60-map-22-3-2.js   ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de map 22 (3) (2) (era ferramentas/map-22-3-2.js)
js/65-medidor-de-imagem.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Medidor de Ima (era ferramentas/medidor-de-imagem.js)
js/70-montador-de-receita.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Montador-de-Re (era ferramentas/montador-de-receita.js)
js/75-montador-sk.js  ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Montador-SK.ht (era ferramentas/montador-sk.js)
js/80-preparador.js   ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de preparador.htm (era ferramentas/preparador.js)
js/85-projeto-unificado.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de projeto_unific (era ferramentas/projeto-unificado.js)
js/90-pwa-1bu.js      ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Pwa 1bu.html ( (era ferramentas/pwa-1bu.js)
js/91-testador-apis-2.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Testador-APIs  (era ferramentas/testador-apis-2.js)
js/92-testador-apis.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Testador-APIs. (era ferramentas/testador-apis.js)
js/93-testador-de-js-modulado.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de 🧪 Testador de (era ferramentas/testador-de-js-modulado.js)
js/94-validador-codigo-e-api.js← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Validador Códi (era ferramentas/validador-codigo-e-api.js)
js/95-virar-app.js    ← Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Virar-App.html (era ferramentas/virar-app.js)
js/96-testador-de-js-modulado.js← 🧪 Testador de JS Modulado — 🧪 Testador de JS Modulado (era 🧪 Testador de JS Modulado.html)
js/97-ai-studio-27-12-a-1-limpo-limp.js← AI Studio PC — Título (era AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html)
js/98-cesta-de-ideias-22-12-d.js← Cesta de Ideias — 🧺 Cesta de Ideias (era Cesta-de-Ideias-22-12-D.html)
js/98-comparador-de-versoes.js← Comparador de Versões (era Comparador-de-Versoes.html)
js/98-conversor-imagem.js← Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico (era conversor imagem.html)
js/98-dashboard.js    ← Dashboard de Monitoramento - Projeto Jurídico — 📊 Dashboard de Monito (era Dashboard.html)
js/98-debug-visual.js ← Analisador Automático + Debugger Visual — 🔍 Analisador Automático + D (era Debug Visual.html)
js/98-faxina-sk-1-corrigido.js← 🧹 Faxina SK — ♻️ Restaurador Universal v21/11-A (era Faxina-SK (1)_corrigido.html)
js/98-hub.js          ← Ferramentas montadas — 🧩 Ferramentas montadas (22) (era ferramentas/hub.html)
js/98-gerarapk.js     ← Gerador de APK — EAS Config — Gerador de Config EAS (era GerarAPK.html)
js/98-hub.js          ← novos Cloude — novos Cloude (era hub.html)
js/98-inicio.js       ← Virar App (PWA instalável) (era index.html)
js/98-kit-receitas-sk.js← 🧰 Kit de Receitas SK — 🧰 Kit de Receitas SK (era Kit-Receitas-SK.html)
js/98-laboratorio-html-5.js← 🧪 Laboratório HTML — ♻️ Restaurador Universal v21/11-A (era Laboratorio-HTML (5).html)
js/98-map-22-3-2.js   ← Iara 2.0 - Mapeador Profissional de Dependências — 🕸️ Iara 2.0 — Mape (era map 22 (3) (2).html)
js/98-medidor-de-imagem.js← Medidor de Imagem — Medidor de Imagem (era Medidor de Imagem.html)
js/98-montador-de-receita.js← 🧾 Montador de Receita — 🧾 Montador de Receita (era Montador-de-Receita.html)
js/98-montador-sk.js  ← Montador SK (era Montador-SK.html)
js/98-preparador.js   ← Preparar Prints para IA — 🖼️ Preparar Prints para IA (era preparador.html)
js/98-projeto-unificado.js← SK Um por Um — '+U.esc(cv.titulo)+' (era projeto_unificado.html)
js/98-pwa-1bu.js      ← 🔧 PWA Builder — Gerador de Instalação — 🔧 PWA Builder (era Pwa 1bu.html)
js/98-testador-apis-2.js← Porteiro — Raio-X e Testador de APIs — 🧪 Testador de APIs (era Testador-APIs (2).html)
js/98-testador-apis.js← Porteiro — Testador de APIs — 🚪 Porteiro — Testador de APIs (era Testador-APIs.html)
js/98-validador-codigo-e-api.js← Validador de Código + Testador de API — 🧪 Validador de Código + Testa (era Validador Código e Api.html)
js/98-virar-app.js    ← Virar App (PWA instalável) (era Virar-App.html)
js/99-app.js          ← o último: monta a tela com o que embarcou
```

## 3. As partes, uma por uma

| # | Era | Vira | Tipo | O que faz | Usa |
|---|---|---|---|---|---|
| 1 | `ferramentas/ai-studio-27-12-a-1-limpo-limpo-unico.js` | `js/10-ai-studio-27-12-a-1-limpo-limp.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de AI-Studio-27-12-A _1_-limpo-limpo- | — |
| 2 | `ferramentas/cesta-de-ideias-22-12-d.js` | `js/15-cesta-de-ideias-22-12-d.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Cesta-de-Ideias-22-12-D.html (não  | — |
| 3 | `ferramentas/comparador-de-versoes.js` | `js/20-comparador-de-versoes.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Comparador-de-Versoes.html (não ed | — |
| 4 | `ferramentas/conversor-imagem.js` | `js/25-conversor-imagem.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de conversor imagem.html (não edite a | — |
| 5 | `ferramentas/dashboard.js` | `js/30-dashboard.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Dashboard.html (não edite aqui: mu | — |
| 6 | `ferramentas/debug-visual.js` | `js/35-debug-visual.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Debug Visual.html (não edite aqui: | — |
| 7 | `ferramentas/faxina-sk-1-corrigido.js` | `js/40-faxina-sk-1-corrigido.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Faxina-SK (1)_corrigido.html (não  | — |
| 8 | `ferramentas/gerarapk.js` | `js/45-gerarapk.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de GerarAPK.html (não edite aqui: mud | — |
| 9 | `ferramentas/kit-receitas-sk.js` | `js/50-kit-receitas-sk.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Kit-Receitas-SK.html (não edite aq | — |
| 10 | `ferramentas/laboratorio-html-5.js` | `js/55-laboratorio-html-5.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Laboratorio-HTML (5).html (não edi | — |
| 11 | `ferramentas/map-22-3-2.js` | `js/60-map-22-3-2.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de map 22 (3) (2).html (não edite aqu | — |
| 12 | `ferramentas/medidor-de-imagem.js` | `js/65-medidor-de-imagem.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Medidor de Imagem.html (não edite  | — |
| 13 | `ferramentas/montador-de-receita.js` | `js/70-montador-de-receita.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Montador-de-Receita.html (não edit | — |
| 14 | `ferramentas/montador-sk.js` | `js/75-montador-sk.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Montador-SK.html (não edite aqui:  | — |
| 15 | `ferramentas/preparador.js` | `js/80-preparador.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de preparador.html (não edite aqui: m | — |
| 16 | `ferramentas/projeto-unificado.js` | `js/85-projeto-unificado.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de projeto_unificado.html (não edite  | package.json |
| 17 | `ferramentas/pwa-1bu.js` | `js/90-pwa-1bu.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Pwa 1bu.html (não edite aqui: mude | — |
| 18 | `ferramentas/testador-apis-2.js` | `js/91-testador-apis-2.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Testador-APIs (2).html (não edite  | ..., x |
| 19 | `ferramentas/testador-apis.js` | `js/92-testador-apis.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Testador-APIs.html (não edite aqui | x |
| 20 | `ferramentas/testador-de-js-modulado.js` | `js/93-testador-de-js-modulado.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de 🧪 Testador de JS Modulado.html (n | — |
| 21 | `ferramentas/validador-codigo-e-api.js` | `js/94-validador-codigo-e-api.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Validador Código e Api.html (não e | — |
| 22 | `ferramentas/virar-app.js` | `js/95-virar-app.js` | logica | Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Virar-App.html (não edite aqui: mu | — |
| 23 | `🧪 Testador de JS Modulado.html` | `js/96-testador-de-js-modulado.js` | tela | 🧪 Testador de JS Modulado — 🧪 Testador de JS Modulado | ${a.nome}, estilo.css |
| 24 | `AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html` | `js/97-ai-studio-27-12-a-1-limpo-limp.js` | tela | AI Studio PC — Título | jszip.min.js, manifest.json, favicon.ico,  |
| 25 | `Cesta-de-Ideias-22-12-D.html` | `js/98-cesta-de-ideias-22-12-d.js` | tela | Cesta de Ideias — 🧺 Cesta de Ideias | manifest.json |
| 26 | `Comparador-de-Versoes.html` | `js/98-comparador-de-versoes.js` | tela | Comparador de Versões | — |
| 27 | `conversor imagem.html` | `js/98-conversor-imagem.js` | tela | Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico | — |
| 28 | `Dashboard.html` | `js/98-dashboard.js` | tela | Dashboard de Monitoramento - Projeto Jurídico — 📊 Dashboard de Monitoramento | — |
| 29 | `Debug Visual.html` | `js/98-debug-visual.js` | tela | Analisador Automático + Debugger Visual — 🔍 Analisador Automático + Debugger Visual | — |
| 30 | `Faxina-SK (1)_corrigido.html` | `js/98-faxina-sk-1-corrigido.js` | tela | 🧹 Faxina SK — ♻️ Restaurador Universal v21/11-A | — |
| 31 | `ferramentas/hub.html` | `js/98-hub.js` | tela | Ferramentas montadas — 🧩 Ferramentas montadas (22) | hub.webmanifest, favicon.ico, icon.svg, apple-touch-icon.png |
| 32 | `GerarAPK.html` | `js/98-gerarapk.js` | tela | Gerador de APK — EAS Config — Gerador de Config EAS | — |
| 33 | `hub.html` | `js/98-hub.js` | tela | novos Cloude — novos Cloude | hub.webmanifest, favicon.ico, icon.svg, apple-touch-icon.png |
| 34 | `index.html` | `js/98-inicio.js` | tela | Virar App (PWA instalável) | manifest.json, favicon.ico, icon.svg, apple-touch-icon.png |
| 35 | `Kit-Receitas-SK.html` | `js/98-kit-receitas-sk.js` | tela | 🧰 Kit de Receitas SK — 🧰 Kit de Receitas SK | — |
| 36 | `Laboratorio-HTML (5).html` | `js/98-laboratorio-html-5.js` | tela | 🧪 Laboratório HTML — ♻️ Restaurador Universal v21/11-A | main.tsx |
| 37 | `map 22 (3) (2).html` | `js/98-map-22-3-2.js` | tela | Iara 2.0 - Mapeador Profissional de Dependências — 🕸️ Iara 2.0 — Mapeador Profissional | — |
| 38 | `Medidor de Imagem.html` | `js/98-medidor-de-imagem.js` | tela | Medidor de Imagem — Medidor de Imagem | — |
| 39 | `Montador-de-Receita.html` | `js/98-montador-de-receita.js` | tela | 🧾 Montador de Receita — 🧾 Montador de Receita | , [^ |
| 40 | `Montador-SK.html` | `js/98-montador-sk.js` | tela | Montador SK | sk-embutidas.js, sk-ponte.js |
| 41 | `preparador.html` | `js/98-preparador.js` | tela | Preparar Prints para IA — 🖼️ Preparar Prints para IA | — |
| 42 | `projeto_unificado.html` | `js/98-projeto-unificado.js` | tela | SK Um por Um — '+U.esc(cv.titulo)+' | manifest.json, NN-nome.js, App.tsx, main.tsx |
| 43 | `Pwa 1bu.html` | `js/98-pwa-1bu.js` | tela | 🔧 PWA Builder — Gerador de Instalação — 🔧 PWA Builder | manifest.json, icon-192.png |
| 44 | `Testador-APIs (2).html` | `js/98-testador-apis-2.js` | tela | Porteiro — Raio-X e Testador de APIs — 🧪 Testador de APIs | ..., x |
| 45 | `Testador-APIs.html` | `js/98-testador-apis.js` | tela | Porteiro — Testador de APIs — 🚪 Porteiro — Testador de APIs | x |
| 46 | `Validador Código e Api.html` | `js/98-validador-codigo-e-api.js` | tela | Validador de Código + Testador de API — 🧪 Validador de Código + Testador de API | — |
| 47 | `Virar-App.html` | `js/98-virar-app.js` | tela | Virar App (PWA instalável) | manifest.webmanifest, icone-192.png |

## 4. Montar passo a passo (cada bloco é um pedido pronto: 📋 Copiar → colar na IA)

### Passo 0 — combinar as regras com a IA

```text
Vamos recriar o app "Virar App (PWA instalável)" como HTML MODULAR, que abre pelo index.html, sem servidor e sem nada da Replit.
Regras: (1) index.html chama os arquivos js/ na ordem, antes do </body>; (2) js/00-core.js cria window.APP com APP.registrar(modulo), APP.guardar(chave, valor) em IndexedDB/localStorage e APP.avisar(texto); (3) cada arquivo js/NN-nome.js cuida de UM assunto, começa com (function (APP) { e termina com })(window.APP); (4) js/99-app.js vem por último e monta a tela com os módulos registrados; (5) textos em português do Brasil.
Vou pedir UM arquivo por vez. Responda só com o arquivo completo, sem cortar nada. Primeiro: crie index.html, css/app.css e js/00-core.js.
```

### Passo 1 — `js/10-ai-studio-27-12-a-1-limpo-limp.js` (era `ferramentas/ai-studio-27-12-a-1-limpo-limpo-unico.js`, 3 linhas)

```text
Crie js/10-ai-studio-27-12-a-1-limpo-limp.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: desligar, rol, cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, est, uid, isMobile, escapeHtml, copyText, activeConv.
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search, http://127.0.0.1:7790/falar, kits/, dados/x.json, kits/servir.py, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 2 — `js/15-cesta-de-ideias-22-12-d.js` (era `ferramentas/cesta-de-ideias-22-12-d.js`, 3 linhas)

```text
Crie js/15-cesta-de-ideias-22-12-d.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Cesta-de-Ideias-22-12-D.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: aviso, abrirDB, guardar, ler, salvar, pintarOnde, carregarZip, novoId, tam, pintar, profundidades, blocosJS, tenta, fecha, blocosCSS, blocosMD, blocosDe, linhaDe.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 3 — `js/20-comparador-de-versoes.js` (era `ferramentas/comparador-de-versoes.js`, 3 linhas)

```text
Crie js/20-comparador-de-versoes.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Comparador-de-Versoes.html (não edite aqui: mude o original e monte de novo).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 4 — `js/25-conversor-imagem.js` (era `ferramentas/conversor-imagem.js`, 3 linhas)

```text
Crie js/25-conversor-imagem.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de conversor imagem.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: carregarImagem, setModo, processar, fazerOCR, fazerComprimir, setProgresso, copiarTexto, baixarImagem, limpar, formatBytes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 5 — `js/30-dashboard.js` (era `ferramentas/dashboard.js`, 3 linhas)

```text
Crie js/30-dashboard.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Dashboard.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: handleFile, analyzeProjectForMonitoring, updateDashboard, switchTab, refreshDashboard.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 6 — `js/35-debug-visual.js` (era `ferramentas/debug-visual.js`, 3 linhas)

```text
Crie js/35-debug-visual.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Debug Visual.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: handleFile, analyzeProject, analyzeConfig, analyzeDependencies, analyzeEndpoints, analyzeReplitBindings, analyzeErrors, analyzeDataFlow, analyzeSecurity, displayResults, switchTab, calculateHealth, exportReport, downloadFile, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 7 — `js/40-faxina-sk-1-corrigido.js` (era `ferramentas/faxina-sk-1-corrigido.js`, 3 linhas)

```text
Crie js/40-faxina-sk-1-corrigido.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Faxina-SK (1)_corrigido.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: desligar, rol.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 8 — `js/45-gerarapk.js` (era `ferramentas/gerarapk.js`, 3 linhas)

```text
Crie js/45-gerarapk.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de GerarAPK.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: loadZip, processZipFile, autoSlug, autoPackage, selectBuild, generateFiles.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 9 — `js/50-kit-receitas-sk.js` (era `ferramentas/kit-receitas-sk.js`, 3 linhas)

```text
Crie js/50-kit-receitas-sk.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Kit-Receitas-SK.html (não edite aqui: mude o original e monte de novo).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 10 — `js/55-laboratorio-html-5.js` (era `ferramentas/laboratorio-html-5.js`, 3 linhas)

```text
Crie js/55-laboratorio-html-5.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Laboratorio-HTML (5).html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: esc, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo, carregar, montarParaVer, ler, mostrar, destacar, tirarRealce, ligarToque, alvoDe, bloqueia.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/, https://api.anthropic.com/v1/messages. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 11 — `js/60-map-22-3-2.js` (era `ferramentas/map-22-3-2.js`, 3 linhas)

```text
Crie js/60-map-22-3-2.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de map 22 (3) (2).html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: resizeCanvas, loadFiles, loadZip, loadTarGz, loadTar, isCodeFile, addFile, finishLoading, parseImports, resolveImportedBy, resolveImport, detectCycles, dfs, buildNodes, layoutGraph, simulateForce, draw, drawEdge.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 12 — `js/65-medidor-de-imagem.js` (era `ferramentas/medidor-de-imagem.js`, 3 linhas)

```text
Crie js/65-medidor-de-imagem.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Medidor de Imagem.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: fmt, caber, gemini, claude, openai, abrirImagem, versao, linhas, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 13 — `js/70-montador-de-receita.js` (era `ferramentas/montador-de-receita.js`, 3 linhas)

```text
Crie js/70-montador-de-receita.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Montador-de-Receita.html (não edite aqui: mude o original e monte de novo).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 14 — `js/75-montador-sk.js` (era `ferramentas/montador-sk.js`, 3 linhas)

```text
Crie js/75-montador-sk.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Montador-SK.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: solto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 15 — `js/80-preparador.js` (era `ferramentas/preparador.js`, 3 linhas)

```text
Crie js/80-preparador.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de preparador.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: trocarAba, adicionarImagens, soltarArquivos, atualizarGrade, removerImagem, limparImagens, gerarMosaico, baixarMosaico, copiarMosaicoBase64, reduzirTodas, converterBase64, copiarBase64, reduzirImagem, baixarImagem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 16 — `js/85-projeto-unificado.js` (era `ferramentas/projeto-unificado.js`, 3 linhas)

```text
Crie js/85-projeto-unificado.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de projeto_unificado.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: rola.
O original usava as bibliotecas electron, path, fs, http: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://raw.githubusercontent.com/, /proxy/ia, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:7790/ping, http://127.0.0.1:7790/falar, http://127.0.0.1:11434/api/tags, https://api.github.com, dados/x.json, /pc/verificar, http://127.0.0.1:, /pc/preparar-exe, ./. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 17 — `js/90-pwa-1bu.js` (era `ferramentas/pwa-1bu.js`, 3 linhas)

```text
Crie js/90-pwa-1bu.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Pwa 1bu.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: toggleProjectOptions, updateIconPreview, generateManifest, generateSW, generateHTML, generateIconBlob, downloadFile, downloadManifest, downloadSW, downloadHTML, generateAll, showOutput, showAlert.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 18 — `js/91-testador-apis-2.js` (era `ferramentas/testador-apis-2.js`, 3 linhas)

```text
Crie js/91-testador-apis-2.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Testador-APIs (2).html (não edite aqui: mude o original e monte de novo).
O original usava as bibliotecas …: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:11434/api/tags. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 19 — `js/92-testador-apis.js` (era `ferramentas/testador-apis.js`, 3 linhas)

```text
Crie js/92-testador-apis.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Testador-APIs.html (não edite aqui: mude o original e monte de novo).
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:11434/api/tags. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 20 — `js/93-testador-de-js-modulado.js` (era `ferramentas/testador-de-js-modulado.js`, 3 linhas)

```text
Crie js/93-testador-de-js-modulado.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de 🧪 Testador de JS Modulado.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: setStatus, mostrar, esconder, iniciar, carregarArquivos, carregarZip, mostrarLista, analisar, gerarIndex, ordenarPorDependencia.
O original usava as bibliotecas )\n  );\n  const comDep = lista.filter(a =>\n    a.conteudo.includes(, )\n  );\n  return [...semDep, ...comDep];\n}\n<\: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 21 — `js/94-validador-codigo-e-api.js` (era `ferramentas/validador-codigo-e-api.js`, 3 linhas)

```text
Crie js/94-validador-codigo-e-api.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Validador Código e Api.html (não edite aqui: mude o original e monte de novo).
No app original ele tinha estas funções/partes: handleFile, validateCode, detectAPIs, displayResults, switchTab, openApiTest, testAPI, analyzeResponse, closeApiModal, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 22 — `js/95-virar-app.js` (era `ferramentas/virar-app.js`, 3 linhas)

```text
Crie js/95-virar-app.js. Ele faz: Ferramenta gerada pelo 🧩 Montar do Mini SK a partir de Virar-App.html (não edite aqui: mude o original e monte de novo).
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 23 — `js/96-testador-de-js-modulado.js` (era `🧪 Testador de JS Modulado.html`, 540 linhas)

```text
Crie js/96-testador-de-js-modulado.js. Ele faz: 🧪 Testador de JS Modulado — 🧪 Testador de JS Modulado.
No app original ele tinha estas funções/partes: desligar, rol, setStatus, mostrar, esconder, iniciar, carregarArquivos, carregarZip, mostrarLista, analisar, gerarIndex, ordenarPorDependencia.
O original usava as bibliotecas ${m[1]}, )
  );
  const comDep = lista.filter(a =>
    a.conteudo.includes(: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 24 — `js/97-ai-studio-27-12-a-1-limpo-limp.js` (era `AI-Studio-27-12-A _1_-limpo-limpo-UNICO.html`, 5875 linhas)

```text
Crie js/97-ai-studio-27-12-a-1-limpo-limp.js. Ele faz: AI Studio PC — Título.
No app original ele tinha estas funções/partes: desligar, rol, cfg, gravar, encurtar, sistema, textoDe, velhaOpenAI, isolar, pintar, esc, painel, est, uid, isMobile, escapeHtml, copyText, activeConv.
O original usava as bibliotecas react, react-dom: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://api.anthropic.com/v1/messages, http://127.0.0.1:, https://corsproxy.io/?, https://api.anthropic.com/v1/models?limit=100, https://google.serper.dev/search, http://127.0.0.1:7790/falar, kits/, dados/x.json, kits/servir.py, https://openrouter.ai/api/v1/models, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 25 — `js/98-cesta-de-ideias-22-12-d.js` (era `Cesta-de-Ideias-22-12-D.html`, 351 linhas)

```text
Crie js/98-cesta-de-ideias-22-12-d.js. Ele faz: Cesta de Ideias — 🧺 Cesta de Ideias.
No app original ele tinha estas funções/partes: desligar, rol, aviso, abrirDB, guardar, ler, salvar, pintarOnde, carregarZip, novoId, tam, pintar, profundidades, blocosJS, tenta, fecha, blocosCSS, blocosMD.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 26 — `js/98-comparador-de-versoes.js` (era `Comparador-de-Versoes.html`, 186 linhas)

```text
Crie js/98-comparador-de-versoes.js. Ele faz: Comparador de Versões.
No app original ele tinha estas funções/partes: desligar, rol.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 27 — `js/98-conversor-imagem.js` (era `conversor imagem.html`, 476 linhas)

```text
Crie js/98-conversor-imagem.js. Ele faz: Conversor de Imagem Econômico — 🖼️ Conversor de Imagem Econômico.
No app original ele tinha estas funções/partes: desligar, rol, carregarImagem, setModo, processar, fazerOCR, fazerComprimir, setProgresso, copiarTexto, baixarImagem, limpar, formatBytes.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 28 — `js/98-dashboard.js` (era `Dashboard.html`, 1030 linhas)

```text
Crie js/98-dashboard.js. Ele faz: Dashboard de Monitoramento - Projeto Jurídico — 📊 Dashboard de Monitoramento.
No app original ele tinha estas funções/partes: desligar, rol, handleFile, analyzeProjectForMonitoring, updateDashboard, switchTab, refreshDashboard.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 29 — `js/98-debug-visual.js` (era `Debug Visual.html`, 1166 linhas)

```text
Crie js/98-debug-visual.js. Ele faz: Analisador Automático + Debugger Visual — 🔍 Analisador Automático + Debugger Visual.
No app original ele tinha estas funções/partes: desligar, rol, handleFile, analyzeProject, analyzeConfig, analyzeDependencies, analyzeEndpoints, analyzeReplitBindings, analyzeErrors, analyzeDataFlow, analyzeSecurity, displayResults, switchTab, calculateHealth, exportReport, downloadFile, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 30 — `js/98-faxina-sk-1-corrigido.js` (era `Faxina-SK (1)_corrigido.html`, 527 linhas)

```text
Crie js/98-faxina-sk-1-corrigido.js. Ele faz: 🧹 Faxina SK — ♻️ Restaurador Universal v21/11-A.
No app original ele tinha estas funções/partes: desligar, rol.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 31 — `js/98-hub.js` (era `ferramentas/hub.html`, 58 linhas)

```text
Crie js/98-hub.js. Ele faz: Ferramentas montadas — 🧩 Ferramentas montadas (22).
No app original ele tinha estas funções/partes: desligar, rol, semChiclete.
Ele usa o que já foi criado em: js/93-testador-de-js-modulado.js, js/10-ai-studio-27-12-a-1-limpo-limp.js, js/15-cesta-de-ideias-22-12-d.js, js/20-comparador-de-versoes.js, js/25-conversor-imagem.js, js/30-dashboard.js, js/35-debug-visual.js, js/40-faxina-sk-1-corrigido.js, js/45-gerarapk.js, js/50-kit-receitas-sk.js, js/55-laboratorio-html-5.js, js/60-map-22-3-2.js, js/65-medidor-de-imagem.js, js/70-montador-de-receita.js, js/75-montador-sk.js, js/80-preparador.js, js/85-projeto-unificado.js, js/90-pwa-1bu.js, js/91-testador-apis-2.js, js/92-testador-apis.js, js/94-validador-codigo-e-api.js, js/95-virar-app.js (pelo APP).
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 32 — `js/98-gerarapk.js` (era `GerarAPK.html`, 372 linhas)

```text
Crie js/98-gerarapk.js. Ele faz: Gerador de APK — EAS Config — Gerador de Config EAS.
No app original ele tinha estas funções/partes: desligar, rol, loadZip, processZipFile, autoSlug, autoPackage, selectBuild, generateFiles.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 33 — `js/98-hub.js` (era `hub.html`, 288 linhas)

```text
Crie js/98-hub.js. Ele faz: novos Cloude — novos Cloude.
No app original ele tinha estas funções/partes: rec, esc, card, show.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 34 — `js/98-inicio.js` (era `index.html`, 164 linhas)

```text
Crie js/98-inicio.js. Ele faz: Virar App (PWA instalável).
No app original ele tinha estas funções/partes: desligar, rol.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 35 — `js/98-kit-receitas-sk.js` (era `Kit-Receitas-SK.html`, 53 linhas)

```text
Crie js/98-kit-receitas-sk.js. Ele faz: 🧰 Kit de Receitas SK — 🧰 Kit de Receitas SK.
No app original ele tinha estas funções/partes: desligar, rol.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 36 — `js/98-laboratorio-html-5.js` (era `Laboratorio-HTML (5).html`, 937 linhas)

```text
Crie js/98-laboratorio-html-5.js. Ele faz: 🧪 Laboratório HTML — ♻️ Restaurador Universal v21/11-A.
No app original ele tinha estas funções/partes: desligar, rol, esc, msg, nome, resumo, marcar, naFonte, noPalco, palco, textoLimpo, carregar, montarParaVer, ler, mostrar, destacar, tirarRealce, ligarToque.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/, https://api.anthropic.com/v1/messages. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 37 — `js/98-map-22-3-2.js` (era `map 22 (3) (2).html`, 867 linhas)

```text
Crie js/98-map-22-3-2.js. Ele faz: Iara 2.0 - Mapeador Profissional de Dependências — 🕸️ Iara 2.0 — Mapeador Profissional.
No app original ele tinha estas funções/partes: desligar, rol, resizeCanvas, loadFiles, loadZip, loadTarGz, loadTar, isCodeFile, addFile, finishLoading, parseImports, resolveImportedBy, resolveImport, detectCycles, dfs, buildNodes, layoutGraph, simulateForce.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 38 — `js/98-medidor-de-imagem.js` (era `Medidor de Imagem.html`, 124 linhas)

```text
Crie js/98-medidor-de-imagem.js. Ele faz: Medidor de Imagem — Medidor de Imagem.
No app original ele tinha estas funções/partes: desligar, rol, fmt, caber, gemini, claude, openai, abrirImagem, versao, linhas, pintar.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 39 — `js/98-montador-de-receita.js` (era `Montador-de-Receita.html`, 136 linhas)

```text
Crie js/98-montador-de-receita.js. Ele faz: 🧾 Montador de Receita — 🧾 Montador de Receita.
No app original ele tinha estas funções/partes: desligar, rol.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 40 — `js/98-montador-sk.js` (era `Montador-SK.html`, 347 linhas)

```text
Crie js/98-montador-sk.js. Ele faz: Montador SK.
No app original ele tinha estas funções/partes: desligar, rol, solto.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 41 — `js/98-preparador.js` (era `preparador.html`, 793 linhas)

```text
Crie js/98-preparador.js. Ele faz: Preparar Prints para IA — 🖼️ Preparar Prints para IA.
No app original ele tinha estas funções/partes: desligar, rol, trocarAba, adicionarImagens, soltarArquivos, atualizarGrade, removerImagem, limparImagens, gerarMosaico, baixarMosaico, copiarMosaicoBase64, reduzirTodas, converterBase64, copiarBase64, reduzirImagem, baixarImagem.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 42 — `js/98-projeto-unificado.js` (era `projeto_unificado.html`, 2335 linhas)

```text
Crie js/98-projeto-unificado.js. Ele faz: SK Um por Um — '+U.esc(cv.titulo)+'.
No app original ele tinha estas funções/partes: desligar, rol, rola.
O original usava as bibliotecas react, react-dom, electron, path, fs, http: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://raw.githubusercontent.com/, /proxy/ia, https://api.groq.com/openai/v1/audio/transcriptions, https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:7790/ping, http://127.0.0.1:7790/falar, http://127.0.0.1:11434/api/tags, https://api.github.com, dados/x.json, /pc/verificar, http://127.0.0.1:, /pc/preparar-exe, ./. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 43 — `js/98-pwa-1bu.js` (era `Pwa 1bu.html`, 839 linhas)

```text
Crie js/98-pwa-1bu.js. Ele faz: 🔧 PWA Builder — Gerador de Instalação — 🔧 PWA Builder.
No app original ele tinha estas funções/partes: desligar, rol, toggleProjectOptions, updateIconPreview, generateManifest, generateSW, generateHTML, generateIconBlob, downloadFile, downloadManifest, downloadSW, downloadHTML, generateAll, showOutput, showAlert.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 44 — `js/98-testador-apis-2.js` (era `Testador-APIs (2).html`, 6720 linhas)

```text
Crie js/98-testador-apis-2.js. Ele faz: Porteiro — Raio-X e Testador de APIs — 🧪 Testador de APIs.
No app original ele tinha estas funções/partes: desligar, rol.
O original usava as bibliotecas …: em HTML puro, use a versão de CDN (ou faça sem ela, se for simples).
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:11434/api/tags. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 45 — `js/98-testador-apis.js` (era `Testador-APIs.html`, 251 linhas)

```text
Crie js/98-testador-apis.js. Ele faz: Porteiro — Testador de APIs — 🚪 Porteiro — Testador de APIs.
No app original ele tinha estas funções/partes: desligar, rol.
Ele chamava estes endereços: https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent, http://127.0.0.1:11434/api/tags. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 46 — `js/98-validador-codigo-e-api.js` (era `Validador Código e Api.html`, 935 linhas)

```text
Crie js/98-validador-codigo-e-api.js. Ele faz: Validador de Código + Testador de API — 🧪 Validador de Código + Testador de API.
No app original ele tinha estas funções/partes: desligar, rol, handleFile, validateCode, detectAPIs, displayResults, switchTab, openApiTest, testAPI, analyzeResponse, closeApiModal, escapeHtml.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 47 — `js/98-virar-app.js` (era `Virar-App.html`, 149 linhas)

```text
Crie js/98-virar-app.js. Ele faz: Virar App (PWA instalável).
No app original ele tinha estas funções/partes: desligar, rol.
Ele chamava estes endereços: https://api.github.com. Em HTML, ligue cada um à função equivalente do módulo certo.
Registre com APP.registrar({ nome, icone, abrir }). Devolva só o arquivo completo.
```

### Passo 48 — `js/99-app.js` e conferir

```text
Crie js/99-app.js: ele olha APP.modulos e monta o menu/abas com um botão para cada módulo. Depois, me mande o index.html atualizado com todos os <script src="js/…"> na ordem certa: js/00-core.js, js/10-ai-studio-27-12-a-1-limpo-limp.js, js/15-cesta-de-ideias-22-12-d.js, js/20-comparador-de-versoes.js, js/25-conversor-imagem.js, js/30-dashboard.js, js/35-debug-visual.js, js/40-faxina-sk-1-corrigido.js, js/45-gerarapk.js, js/50-kit-receitas-sk.js, js/55-laboratorio-html-5.js, js/60-map-22-3-2.js, js/65-medidor-de-imagem.js, js/70-montador-de-receita.js, js/75-montador-sk.js, js/80-preparador.js, js/85-projeto-unificado.js, js/90-pwa-1bu.js, js/91-testador-apis-2.js, js/92-testador-apis.js, js/93-testador-de-js-modulado.js, js/94-validador-codigo-e-api.js, js/95-virar-app.js, js/96-testador-de-js-modulado.js, js/97-ai-studio-27-12-a-1-limpo-limp.js, js/98-cesta-de-ideias-22-12-d.js, js/98-comparador-de-versoes.js, js/98-conversor-imagem.js, js/98-dashboard.js, js/98-debug-visual.js, js/98-faxina-sk-1-corrigido.js, js/98-hub.js, js/98-gerarapk.js, js/98-hub.js, js/98-inicio.js, js/98-kit-receitas-sk.js, js/98-laboratorio-html-5.js, js/98-map-22-3-2.js, js/98-medidor-de-imagem.js, js/98-montador-de-receita.js, js/98-montador-sk.js, js/98-preparador.js, js/98-projeto-unificado.js, js/98-pwa-1bu.js, js/98-testador-apis-2.js, js/98-testador-apis.js, js/98-validador-codigo-e-api.js, js/98-virar-app.js, js/99-app.js.
```

## 5. Conferir no final

- [ ] Abrir o index.html na prévia: aparece a tela sem erro (▤ console vazio)?
- [ ] Cada botão abre a sua parte?
- [ ] Fechar e abrir de novo: os dados continuam?
- [ ] Nada com "replit", "REPL_", "@workspace" no código (🏗️ Preparar confere).
- [ ] 📱 PWA → deixar instalável; 📦 APK ou 🖥️ .exe.
