# Guia do portfólio

Este guia explica como o site funciona, onde editar cada coisa e como criar coisas novas.
No fim tem o histórico do que construímos.

---

## 1. Visão geral

**Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS 3 e Motion (animações).
O site é só front-end. O `next build` gera HTML estático na pasta `out`, que a Cloudflare Pages publica.

**Pastas que importam:**

```
public/                 arquivos servidos direto pelo site (foto, imagens dos projetos)
  foto.jpeg             sua foto do hero
  projetos/<pasta>/     imagens de cada projeto (01.png, 02.png...)

src/
  app/                  as PÁGINAS (cada pasta aqui vira uma rota)
    layout.tsx          moldura de todas as páginas: fontes, navbar, idioma
    page.tsx            página principal "/" (lista as seções na ordem)
    sobre/page.tsx      página "/sobre" (Mais sobre mim)
    globals.css         CSS global (poucas regras; o resto é Tailwind)

  components/           os BLOCOS visuais
    Hero.tsx            primeira tela + transição azul
    Tech.tsx            Tecnologias & ferramentas
    Projects.tsx        seção de projetos (organiza as cartas)
    projects/           peças das cartas: ProjectCard, ProjectGallery, TechIcons
    Career.tsx          carreira e experiências
    Contact.tsx         contato
    SobreContent.tsx    conteúdo da página Mais sobre mim
    Navbar.tsx          botões do topo + menu hambúrguer do mobile
    LangButton.tsx      botão de idioma (bandeira)
    NeoButton.tsx       botão branco com sombra colorida (usado em todo lugar)
    CopyButton.tsx      botão que copia o e-mail
    YouTubePlayer.tsx   vídeo que só carrega no clique
    Reveal.tsx          animação de "aparecer ao rolar" (reutilizável)
    WordReveal.tsx      texto que acende palavra por palavra

  data/                 os DADOS (o que você mais vai editar)
    projects.ts         os 10 projetos
    content.ts          tecnologias, experiências, contatos
    techIcons.ts        ícones das tecnologias
    i18n.ts             textos fixos em português e inglês

  lib/                  utilidades (idioma, media query)
```

**Regra de ouro:** pra mudar *conteúdo*, mexa em `src/data/`. Pra mudar *visual ou comportamento*, mexa em `src/components/`.

---

## 2. Como a página funciona (scroll)

### Não tem uma tela na frente da outra

A página principal é **uma página só, bem comprida**. As seções ficam **empilhadas uma embaixo da outra**, como blocos numa coluna:

```
┌──────────────────────┐  ← topo da página
│  Hero (Início)       │  200vh de altura (2 telas)
│                      │
├──────────────────────┤
│  Tecnologias         │
├──────────────────────┤
│  Projetos            │
├──────────────────────┤
│  Carreira            │
├──────────────────────┤
│  Contato             │
└──────────────────────┘  ← fim da página
```

Quando você rola, a janela do navegador desce por essa coluna. A ordem vem de `src/app/page.tsx`:

```tsx
<Hero />
<Tech />
<Projects />
<Career />
<Contact />
```

Trocar a ordem dessas linhas troca a ordem das seções no site.

### O truque do Hero: `sticky`

O Hero parece uma tela "travada" enquanto o azul toma conta. Funciona assim:

1. A `<section>` do Hero tem **200vh** de altura (duas telas).
2. Dentro dela, o conteúdo visível é uma `div` com `sticky top-0 h-screen`. `sticky` faz essa div **grudar no topo** da janela enquanto a seção ainda está passando.
3. Durante a primeira tela de rolagem, a seção desce, mas a div fica parada. Esse trecho de rolagem vira o "controle" da animação.
4. O `useScroll` do Motion mede o progresso (de 0 a 1) e cada parte da animação usa esse número:
   - o círculo azul cresce (com um filtro SVG que deixa a borda "líquida");
   - a foto é apagada de baixo pra cima (máscara em gradiente, o "eraser");
   - o nome some.
5. Quando a seção termina, a div desgruda e sobe junto, e a seção Tecnologias (também azul) aparece embaixo, sem emenda.

Resumindo: não existe uma tela por cima da outra. É uma seção alta com uma parte grudada, e o scroll vira o controle da animação.

### As outras animações

- **`Reveal`**: o elemento começa invisível e deslocado e anima quando entra na tela (`whileInView`). Acontece uma vez só.
- **Linha da carreira e frase "Veja por onde eu já passei"**: também usam `useScroll`, então andam conforme você rola.
- **Cartas de projeto**: usam `layout` / `layoutId` do Motion. Quando a carta muda de lugar ou tamanho, o Motion anima a transição sozinho.

### Navbar e links

Cada seção tem um `id` (`inicio`, `tecnologias`, `projetos`, `carreira`, `contato`). Os botões apontam pra `/#projetos`, por exemplo, e o navegador rola até o elemento com esse `id`.

### A página "Mais sobre mim" é outra rota

`/sobre` é uma **página separada de verdade** (arquivo `src/app/sobre/page.tsx`). Clicar no botão troca de página, não rola.

---

## 3. Onde editar cada coisa

| Quero mudar... | Arquivo | O quê |
|---|---|---|
| Ordem das seções | `src/app/page.tsx` | ordem dos componentes |
| Nome no hero | `src/components/Hero.tsx` | `["Kauê", "Victor"]` |
| Texto do hero (PT/EN) | `src/data/i18n.ts` | `hero.subtitle` (desktop) e `hero.subtitleMobile` |
| Sua foto | `public/foto.jpeg` | substitua o arquivo (mesmo nome) |
| Títulos das seções, botões, textos fixos | `src/data/i18n.ts` | bloco `pt` e bloco `en` |
| Projetos | `src/data/projects.ts` | ver seção 4.1 |
| Tecnologias da seção Tecnologias | `src/data/content.ts` | `techGroups` → `items` |
| Experiências | `src/data/content.ts` | `experiences` |
| Contatos | `src/data/content.ts` | `contacts` |
| Página Mais sobre mim (textos, interesses) | `src/data/i18n.ts` | bloco `sobre` |
| Música | `src/components/SobreContent.tsx` | `videoId` e `title` do `YouTubePlayer` |
| Cores principais | `tailwind.config.ts` | `brand` (azul), `violet`, `ink`... |
| Botões da navbar | `src/components/Navbar.tsx` | lista `items` (nome em `i18n.ts` → `nav`) |

---

## 4. Receitas

### 4.1 Editar ou adicionar um projeto

Arquivo: `src/data/projects.ts`. Cada projeto é um bloco assim:

```ts
{
  id: "meu-projeto",                 // único, sem espaço
  name: "Meu Projeto",
  description: "Texto em português.",
  descriptionEn: "Text in English.",
  images: gallery("meu_projeto", 3), // public/projetos/meu_projeto/01.png..03.png
  tech: ["react", "typescript"],     // chaves de techIcons.ts
  github: "https://github.com/...",  // "" = aparece "Em andamento"
},
```

- **Novo projeto:** copie um bloco inteiro, cole onde quiser na lista (a ordem da lista é a ordem das cartas) e troque os valores.
- **Remover:** apague o bloco.
- **Sem GitHub:** `github: ""` mostra a etiqueta "Em andamento" e esconde o botão do GitHub.

### 4.2 Imagens de um projeto

1. Crie a pasta `public/projetos/<nome_da_pasta>/`.
2. Coloque as imagens como `01.png`, `02.png`, `03.png`...
3. No projeto, use `images: gallery("<nome_da_pasta>", <quantidade>)`.

A primeira imagem é a capa. Com uma imagem só, a galeria não mostra setas. Também dá pra listar os caminhos na mão:
`images: ["/projetos/x/capa.jpg", "/projetos/x/tela2.jpg"]`.

> O site só enxerga o que está dentro de `public/`. A pasta `imagens/` da raiz é só o seu rascunho.

### 4.3 Adicionar uma tecnologia (ícone)

Se o ícone já existe em `src/data/techIcons.ts`, é só usar a chave (`"react"`, `"python"`...). O editor autocompleta.

Pra criar um novo:

1. Procure a tecnologia em https://simpleicons.org e clique pra baixar o SVG.
2. Abra o SVG num editor de texto e copie o valor de `d="..."`.
3. Em `techIcons.ts`, copie um bloco (por exemplo o `mysql`) e troque:
   ```ts
   docker: {
     name: "Docker",        // aparece no tooltip
     color: "#2496ED",      // cor oficial (o simpleicons mostra o hex)
     viewBox: "0 0 24 24",  // Simple Icons usa sempre esse
     path: "M13.98 11.08...", // o d="..." que você copiou
   },
   ```
4. Use `"docker"` nos projetos (`tech`) ou na seção Tecnologias (`items` em `content.ts`).

Se o ícone não existir no Simple Icons, o Devicon (https://devicon.dev) também serve. Nele o `viewBox` costuma ser `"0 0 128 128"`.

### 4.4 Experiência nova

Em `src/data/content.ts`, dentro de `experiences`, copie um bloco:

```ts
{
  role: "Cargo",
  roleEn: "Role",
  company: "Empresa",
  period: "01/2027 - atual",
  description: "Texto em português.",
  descriptionEn: "Text in English.",
},
```

### 4.5 Contatos

Em `src/data/content.ts` → `contacts`:

- `{ label: "LinkedIn", href: "https://..." }` vira um botão que abre o link.
- `{ label: "email@x.com", copy: "email@x.com" }` vira um botão que copia o texto.

### 4.6 Textos e idioma

O idioma é controlado por `src/lib/i18n.tsx`. Ele guarda a escolha no navegador (`localStorage`).

- **Texto fixo** (título, botão): edite em `src/data/i18n.ts`, nos dois blocos (`pt` e `en`).
- **Texto novo num componente:**
  1. Adicione a chave nos dois blocos, por exemplo `contact: { ..., novoTexto: "Olá" }` no `pt` e `novoTexto: "Hello"` no `en`. O TypeScript reclama se faltar no `en`.
  2. No componente: `const { t } = useLang();` e use `{t.contact.novoTexto}`.
- **Conteúdo** (projetos, experiências): campos com final `En` nos arquivos de dados.

### 4.7 Criar uma seção nova na página principal

1. Crie `src/components/MinhaSecao.tsx`:
   ```tsx
   "use client";
   import Reveal from "./Reveal";

   export default function MinhaSecao() {
     return (
       <section id="minha-secao" className="bg-[#07070b] px-6 py-28 md:px-14">
         <div className="mx-auto max-w-6xl">
           <Reveal>
             <h2 className="text-5xl font-black text-white md:text-7xl">Título</h2>
           </Reveal>
         </div>
       </section>
     );
   }
   ```
2. Coloque em `src/app/page.tsx` na posição desejada: `<MinhaSecao />` (com o `import` no topo).
3. Botão na navbar (opcional): adicione `{ id: "minha-secao", href: "/#minha-secao", shadow: "#6d28d9" }` em `items` no `Navbar.tsx` e o nome em `i18n.ts` → `nav` (nos dois idiomas).

> `"use client"` é necessário quando o componente usa animação, clique, estado ou o idioma. Sem isso, o Next renderiza ele só no servidor.

### 4.8 Criar uma página nova

Cada pasta em `src/app` vira uma rota. Pra criar `/certificados`:

1. Crie `src/app/certificados/page.tsx`:
   ```tsx
   export const metadata = { title: "Certificados | Kauê Victor" };

   export default function Certificados() {
     return <main className="min-h-screen px-6 pt-40 text-white">Conteúdo</main>;
   }
   ```
2. Link pra ela: `href: "/certificados"`.

A navbar e o idioma já aparecem sozinhos, porque vêm do `layout.tsx`.

### 4.9 Tailwind em 30 segundos

As classes no `className` são o CSS:

- `px-6` = padding horizontal, `mt-4` = margem em cima, `text-5xl` = tamanho da fonte.
- `md:` = só a partir de 768px (desktop). Sem prefixo vale pra todas as telas, e o `md:` sobrescreve. Exemplo: `text-4xl md:text-7xl` fica pequeno no celular e grande no desktop.
- Cor custom: `bg-[#6d28d9]`. Cores do tema: `bg-brand`, `text-violet`, `text-ink`.

---

## 5. Rodar e publicar

**Rodar local** (no terminal do WSL, na pasta do projeto):

```
node node_modules/next/dist/bin/next dev
```

Depois é só abrir http://localhost:3000.

> Usamos `node node_modules/...` porque o `npm` do seu WSL é o do Windows. Instalar o npm nativo no Linux (`sudo apt install npm` ou nvm) resolve isso e aí `npm run dev` funciona normal.

**Testar o build** (igual a Cloudflare faz):

```
node node_modules/next/dist/bin/next build
```

**Publicar:** commit e push na branch `main`. A Cloudflare Pages roda `npx next build` e publica a pasta `out`.
Isso funciona por causa do `output: "export"` no `next.config.mjs`. Ele também desliga a otimização de imagens (`images.unoptimized`), porque no modo estático não tem servidor pra otimizar.

---

## 6. O que construímos juntos (histórico)

1. **Base do projeto:** Next.js + TypeScript + Tailwind + Motion. Visual inspirado nos seus prints: painel azul, fundo preto e botões brancos com sombra colorida.
2. **Hero:** o nome sobe, os botões caem e o "Role para continuar" pisca. Ajustamos o tamanho do scroll pra uma rolada só.
3. **Transição líquida azul:** o círculo cresce com borda "líquida", a foto é apagada e o nome some.
4. **Navbar:** os botões crescem no hover e no item ativo, e somem depois de 5s parado.
5. **Foto real:** fica em `public/foto.jpeg`, sem otimização pra não perder qualidade.
6. **Projetos:** 10 cartas, galeria com setas e arraste (as setas somem depois de 4s), ícones com tooltip, descrição com scroll própria e moldura de janela com a linha roxa que contorna o card aberto.
7. **Tecnologias:** todas as dos projetos, mais AWS, Flutter, Motion e GSAP, com ícones.
8. **Contato:** e-mail com botão de copiar (com animação), LinkedIn e GitHub.
9. **Mais sobre mim:** texto que acende palavra por palavra e o player do YouTube que só carrega no clique.
10. **Deploy:** export estático pra Cloudflare Pages.
11. **Mobile:** menu hambúrguer com aba lateral, correção da largura da página e texto do hero em roxo.
12. **Idiomas:** PT/EN no site inteiro, com o botão de bandeira.
