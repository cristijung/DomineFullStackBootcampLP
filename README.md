# Trilha Full-Stack #VemSer — Landing Page (HTML, CSS & JS Vanilla)

Projeto desenvolvido como material prático do módulo de **Fundamentos Web (HTML5, CSS3 e JavaScript ES6+ Puro)** do programa **#VemSer (DBC Company)**.

O objetivo desta Landing Page é demonstrar como construir uma interface responsiva (**Web e Mobile**), acessível, orientada à conversão e otimizada para atingir pontuação máxima (**100**) nos pilares do **Google Lighthouse**, sem depender de bibliotecas ou frameworks externos.

---

## Estrutura do Projeto

```text
trilha-fullstack-vemser/
├── index.html          # Estrutura semântica e acessível
├── css/
│   └── styles.css      # Estilização Mobile-First com tokens CSS
├── js/
│   └── app.js          # Validação de formulário, FAQ e persistência em localStorage
├── img/
│   └── hero-bootcamp.webp
└── README.md
```

---

## Boas Práticas Aplicadas

### 1. HTML5 Semântico e Limpo

* Uso adequado de landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
* Hierarquia única e lógica de cabeçalhos (`<h1>` → `<h2>` → `<h3>`).
* Link de salto para acessibilidade (*Skip Link*: `"Ir para o conteúdo principal"`).
* Formulário com `<label for="...">` explicitamente associado a cada `<input>`, atributos `autocomplete` e `inputmode` para otimizar o teclado virtual em dispositivos móveis.

### 2. CSS3 Mobile-First & UI/UX

* **Design Tokens:** Variáveis CSS declaradas no `:root` para cores, tipografia, raios de borda e largura máxima de contêiner.
* **Mobile-First Real:** Layout projetado inicialmente para telas estreitas (`320px–375px`) e expandido progressivamente via `@media (min-width: ...)`.
* **Ergonomia de Toque:** Botões e campos interativos com altura mínima de `44px–48px` e contraste de cores em conformidade com WCAG AA/AAA.
* **Navegabilidade e Conforto:** Destaque nítido de foco com `:focus-visible` e suporte a `@media (prefers-reduced-motion: reduce)`.

### 3. JavaScript Vanilla Seguro e Desacoplado

* Carregamento não bloqueante via `<script src="js/app.js" defer></script>`.
* **Validação Acessível:** Feedback de erro por campo utilizando `aria-invalid`, `aria-describedby` e regiões `aria-live="polite"`.
* **Persistência Local (`localStorage`):** Armazenamento e listagem das inscrições diretamente no navegador, utilizando `createElement` e `textContent` (prevenindo injeção de HTML/XSS) e blocos `try/catch` para resiliência.

### 4. Otimização para Core Web Vitals & Lighthouse

* **LCP (Largest Contentful Paint):** Imagem principal em formato `.webp` com `fetchpriority="high"` e zero scripts bloqueadores de renderização.
* **CLS (Cumulative Layout Shift):** Atributos explícitos `width="560"` e `height="384"` na imagem da primeira dobra para evitar saltos visuais.
* **INP (Interaction to Next Paint):** Zero overhead de frameworks/CDNs pesados, mantendo a *main thread* livre e respostas instantâneas.

---

## Como Executar Localmente

1. Adicione a imagem `hero-bootcamp.webp` (proporção `560x384`) dentro da pasta `img/`.
2. Inicie um servidor local na raiz do projeto (ex.: extensão **Live Server** no VS Code ou via terminal):

   ```bash
   npx serve .
   ```
3. Abra o endereço local no **Google Chrome** (preferencialmente em **janela anônima** para que extensões não interfiram na medição).
4. Abra o **DevTools (`F12`)** → aba **Lighthouse** → selecione **Mobile** ou **Desktop** e clique em **Analisar carregamento da página**.

---

## Ferramentas Recomendadas para Auditoria

* **Chrome DevTools (Device Toolbar & Lighthouse):** Emulação de telas móveis, rede 4G e métricas de Core Web Vitals.
* **WAVE Evaluation Tool / axe DevTools:** Inspeção de contraste, rótulos de formulário e conformidade WCAG.
* **HeadingsMap:** Validação da árvore hierárquica de títulos (`<h1>` a `<h6>`).

---
https://stitch.google.com/projects/15434855227140868268 

---

Desenvolvido: © 2026 - Cristina Jung - Todos os direitos reservados

