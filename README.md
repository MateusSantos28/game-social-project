# Análise Técnica: Game Social Project (TECH QUEST)

Este documento detalha as ferramentas, a arquitetura de execução e as dependências necessárias para rodar o projeto `mateussantos28/game-social-project` localmente na sua máquina.

---

## 🛠️ 1. Ferramentas, Linguagens e Tecnologias

O projeto é um jogo web 2D no estilo RPG/Exploração construído com uma arquitetura híbrida: utiliza **React** para a interface de usuário (HUD, menus, diálogos e telas sobrepostas) e uma **Engine própria em TypeScript puro** que manipula elementos nativos do navegador para gráficos e áudio, sem depender de bibliotecas externas de jogos (como Phaser ou PixiJS).

### Linguagens e Estilização
* **TypeScript (`.ts`, `.tsx`):** Linguagem principal utilizada em toda a lógica da engine, sistemas do jogo, tipagens e componentes de interface.
* **HTML5:** Estrutura base (`index.html`) e uso intensivo da **HTML5 Canvas 2D API** para renderização gráfica do jogo.
* **CSS3 Vanilla:** Estilização modularizada dividida por responsabilidades na pasta `/css` (`base.css`, `battle.css`, `controls.css`, `dialogue.css`, `hud.css`, `minigames.css`, `responsive.css`, `screens.css`), unificadas no `style.css`.
* **Google Fonts:** Uso da fonte pixelada `'Press Start 2P'` carregada via CDN para manter a estética retrô.

### Frameworks e Bibliotecas Principais
* **React 19 (`react`, `react-dom`):** Utilizado exclusivamente como camada de UI (*Overlays*) sobre o Canvas do jogo (telas de título, seleção de personagens, HUD, diálogos, minigames e controles mobile).

### Build Tool e Servidor de Desenvolvimento
* **Vite (`vite` + `@vitejs/plugin-react`):** Empacotador (*bundler*) moderno que gerencia o servidor de desenvolvimento local com *Hot Module Replacement* (HMR) e otimiza o build de produção.

### Qualidade e Padronização de Código (Linters & Formatters)
* **ESLint 9 (`eslint`, `typescript-eslint`, `@eslint/js`, `globals`):** Ferramenta de análise estática configurada no formato *Flat Config* (`eslint.config.js`) para encontrar problemas e manter boas práticas no TypeScript.
* **Prettier (`prettier`, `eslint-config-prettier`):** Formatador de código automático integrado ao ESLint para evitar conflitos de regras de estilo (configurado via `.prettierrc`).

### APIs Nativas do Navegador Utilizadas pela Engine
* **CanvasRenderingContext2D:** Renderização procedural de cenários, tilesets, animações de batalha, sprites PNG e até um minigame em estilo raycasting/3D (`DoomSystem.ts`).
* **Web Audio API (`AudioContext`):** Utilizada no arquivo `Sound.ts` para sintetizar efeitos sonoros retrô (8-bit/chiptune) proceduralmente via código (ondas quadradas, triangulares e dente de serra), dispensando arquivos `.mp3` ou `.wav`.
* **Web Storage API (`localStorage`):** Utilizada no `SaveSystem.ts` para salvar e carregar o progresso do jogador localmente no navegador (chave `techquest_save_v1`).
* **RequestAnimationFrame:** Controle do loop principal de atualização e renderização do jogo.

---

## ⚙️ 2. Como o Código é Executado (Fluxo de Execução)

A execução acontece inteiramente no lado do cliente (*Client-Side* / navegador), orquestrada pelo Vite:

1. **Ponto de Entrada HTML (`index.html`):**
   * O navegador carrega o `index.html`, importa a fonte retrô do Google Fonts e cria a `<div id="root"></div>`.
   * Em seguida, executa o script modular `/src/main.tsx`.

2. **Inicialização do React (`src/main.tsx`):**
   * Importa todos os estilos globais (`../css/style.css`).
   * Renderiza o componente principal `<App />` dentro da `#root`.

3. **Montagem da Interface e Conexão com a Engine (`src/App.tsx`):**
   * O componente `App` monta toda a estrutura DOM do jogo: o `<GameCanvas />` (onde o mundo 2D é desenhado) e todas as camadas sobrepostas (`TitleScreen`, `Hud`, `DialogueOverlay`, `BattleOverlay`, `MinigameOverlay`, `GameControls`, etc.).
   * Também executa o hook `useMobileLayout()` para adaptar a escala do jogo e exibir controles virtuais (D-Pad e botões A/B) caso detecte dispositivos móveis ou telas touch.
   * Dentro de um `useEffect`, assim que o DOM está pronto, o React instancia e inicia a classe `GameEngine`.

4. **Boot da Engine e Game Loop (`src/GameEngine.ts`):**
   * Ao executar `engine.start()`:
     1. Captura o elemento `<canvas id="game-canvas">` e seu contexto 2D (`ctx`).
     2. Carrega os dados salvos no `localStorage` (`SaveSystem`) e faz o pré-carregamento assíncrono das imagens PNG da pasta `public/sprites/` (`SpriteSystem`).
     3. Inicializa todos os subsistemas independentes (`InputSystem`, `ExplorationSystem`, `BattleSystem`, `DialogueSystem`, `ContractSystem`, `DoomSystem`, `UiController`, renderizadores de mapas/cenários e gerenciador de `Minigames`).
     4. Inicia o **Game Loop** contínuo usando `requestAnimationFrame(this.loop)`.
   * **A cada frame (`loop`):**
     * Calcula o `dt` (*delta time*) para garantir velocidade consistente independente da taxa de quadros do monitor.
     * Verifica o estado atual do jogo (`TITLE`, `EXPLORE`, `DIALOGUE`, `MINIGAME`, `BATTLE`, `CONTRACT`, `HALL_OF_FAME` ou `DOOM`) e delega o cálculo de física/movimento (`update`) e o desenho na tela (`render`) apenas para o sistema ativo no momento.

---

## 📦 3. Dependências e Requisitos para Rodar na Sua Máquina

Como o projeto não possui banco de dados externo nem servidor backend dedicado, é muito simples executá-lo localmente.

### Pré-requisitos de Sistema (Ambiente)
Você precisa ter instalado no seu sistema operacional:
1. **Node.js:** Versão **18.x**, **20.x (LTS)** ou superior (necessário para suportar o Vite 6 e ESLint 9).
2. **NPM** (Node Package Manager): Já vem instalado automaticamente junto com o Node.js.
3. **Navegador Web Moderno:** Google Chrome, Mozilla Firefox, Microsoft Edge ou Safari (com suporte a HTML5 Canvas e Web Audio API).

---

### Dependências do Projeto (`package.json`)

Todas as bibliotecas abaixo são baixadas automaticamente na pasta `node_modules` ao instalar o projeto:

#### Dependências de Produção (`dependencies`)
Necessárias para o jogo funcionar no navegador:
* `react` (`^19.0.0`)
* `react-dom` (`^19.0.0`)

#### Dependências de Desenvolvimento (`devDependencies`)
Necessárias para compilar o TypeScript, rodar o servidor local e validar o código:
* `typescript` (`^5.7.2`) — Compilador e verificador de tipos TypeScript.
* `vite` (`^6.0.5`) — Servidor local e empacotador de produção.
* `@vitejs/plugin-react` (`^4.3.4`) — Integração do React com o Vite.
* `@types/react` (`^19.0.0`) e `@types/react-dom` (`^19.0.0`) — Definições de tipos do React para TypeScript.
* `eslint` (`^9.17.0`), `@eslint/js` (`^9.17.0`), `typescript-eslint` (`^8.18.2`), `globals` (`^15.14.0`) — Conjunto de ferramentas de linting.
* `prettier` (`^3.4.2`) e `eslint-config-prettier` (`^9.1.0`) — Formatação padronizada de código.

---

## 🚀 4. Passo a Passo para Executar Localmente

Abra o terminal na pasta raiz do projeto (onde está localizado o arquivo `package.json`) e siga os comandos abaixo:

### 1. Instalar todas as dependências
```bash
npm install
```
*(Dica: Como o repositório possui o arquivo `package-lock.json`, você também pode usar `npm ci` para instalar exatamente as mesmas versões travadas pelo autor).*

### 2. Iniciar o servidor de desenvolvimento
```bash
npm run dev
```
Após rodar este comando, o Vite exibirá no terminal um endereço local (geralmente `http://localhost:5173/`). Basta abrir esse link no seu navegador para jogar!

---

### Outros Comandos Úteis Disponíveis no Projeto

Caso queira testar o build de produção ou verificar a qualidade do código, o `package.json` oferece os seguintes scripts:

| Comando | O que ele faz |
| :--- | :--- |
| `npm run dev` | Inicia o servidor local de desenvolvimento com recarregamento instantâneo (HMR). |
| `npm run build` | Valida a tipagem TypeScript (`tsc --noEmit`) e gera os arquivos otimizados para produção na pasta `dist/`. |
| `npm run preview` | Sobe um servidor local servindo a versão final compilada na pasta `dist/` para testar antes do deploy. |
| `npm run typecheck` | Executa apenas o compilador TypeScript para procurar erros de tipagem sem gerar arquivos. |
| `npm run lint` | Analisa todos os arquivos dentro de `src/` procurando problemas de código com o ESLint. |
| `npm run format` | Formata automaticamente os arquivos `.ts`, `.tsx`, `.css` e `.html` usando o Prettier. |
