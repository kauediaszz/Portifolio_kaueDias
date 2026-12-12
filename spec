# SPEC 01 — Portfólio Pessoal | Kauê Victor

**Versão:** 1.1  
**Status:** Especificação inicial  
**Desenvolvimento:** Kiro IDE  
**Objetivo:** Construir um portfólio pessoal moderno, interativo e visualmente marcante, com animações avançadas vinculadas à rolagem da página.

---

# 1. Orientações gerais

O desenvolvimento deverá seguir o conceito estabelecido neste documento e no brainstorm anterior.

Existem dois tipos de decisões:

- **REQUISITOS OBRIGATÓRIOS:** comportamentos e características descritos explicitamente nesta SPEC. Devem ser respeitados.
- **LIBERDADE CRIATIVA:** elementos que não foram especificados. O Kiro poderá propor e implementar soluções próprias, desde que mantenha coerência com a identidade visual e a experiência desejada.

Não é necessário solicitar aprovação para cada escolha visual secundária.

O objetivo é entregar uma primeira versão funcional e visualmente consistente, que poderá receber ajustes posteriormente.

# 2. Stack tecnológica obrigatória

A aplicação será exclusivamente Front-end.

### Tecnologias

- **Next.js:** framework principal.
- **React:** construção dos componentes.
- **TypeScript:** tipagem e organização do código.
- **Tailwind CSS:** estilização e responsividade.
- **Motion:** animações de interface e transições.
- **GSAP + ScrollTrigger:** animações avançadas controladas pelo scroll, quando necessário.

### Restrições arquiteturais

- Não utilizar Vite.
- Não desenvolver backend próprio.
- Não criar banco de dados.
- Não implementar APIs desnecessárias.
- Não adicionar autenticação.
- Não introduzir serviços externos sem necessidade funcional explícita.

O projeto deverá ser organizado como uma aplicação Next.js, com componentes reutilizáveis e separação adequada de responsabilidades.

Antes de implementar, o Kiro deverá verificar a estrutura existente do projeto e preservar configurações que já estejam corretas.

# 3. Primeira tela — Hero / Apresentação

A primeira tela deverá apresentar minha identidade profissional.

### Elementos obrigatórios

- Meu nome: Kauê Victor.
- Fotografia pessoal.
- Apresentação profissional.
- Botões de navegação.
- Indicação visual para continuar rolando a página.

### Animações de entrada

**Nome:**
- O nome deverá surgir de baixo para cima.
- Utilizar uma transição suave, com movimento vertical e entrada gradual.
- A animação deverá ter destaque na composição inicial.

**Botões:**
- Os botões deverão cair de cima para baixo.
- A entrada deverá acontecer de maneira uniforme, mantendo consistência entre os elementos.
- Utilizar uma animação de queda suave, sem movimentos exagerados ou desordenados.

**Fotografia:**
- A imagem deverá integrar a composição da primeira tela.
- Sua apresentação deverá respeitar a hierarquia visual do nome e dos demais elementos.

O Kiro terá liberdade para definir tempos, curvas de animação, espaçamentos e demais detalhes não especificados.

# 4. Transição principal — Hero para a próxima seção

**REQUISITO VISUAL PRIORITÁRIO**

Esta é uma das interações mais importantes do projeto.

Ao iniciar a rolagem para baixo, a primeira tela deverá passar por uma transformação visual.

### Comportamento desejado

1. O fundo deverá começar a assumir a cor azul definida na identidade visual.
2. Uma região azul localizada no canto da tela deverá começar a aumentar.
3. Essa expansão deverá simular um líquido se espalhando e invadindo progressivamente a tela.
4. O azul deverá crescer até ocupar toda a área visível.
5. Durante essa transformação, a fotografia deverá desaparecer utilizando um efeito de Eraser (apagamento progressivo).
6. O nome deverá desaparecer gradualmente, acompanhando a transição.
7. Ao final, a primeira tela deverá estar completamente tomada pelo fundo azul, preparando a entrada da próxima seção.

### Direção artística

O efeito não deve parecer uma simples troca de cor de fundo.

A intenção é transmitir a sensação de que o azul está invadindo e substituindo a primeira tela, como um líquido que se expande até tomar conta de tudo.

A transição deverá estar vinculada ao progresso do scroll, permitindo que o usuário controle visualmente o avanço do efeito.

Não substituir essa interação por um Fade In convencional ou uma simples mudança instantânea de background.

O Kiro deverá encontrar a melhor implementação técnica para reproduzir esse comportamento.

# 5. Tecnologias e competências

Após a transição, deverá aparecer a seção de tecnologias.

As competências serão organizadas em três grupos:

- Front-end.
- Back-end.
- Infra & Cloud.

Cada grupo deverá apresentar suas respectivas tecnologias e ferramentas.

### Liberdade de implementação

O Kiro poderá decidir:

- Organização visual dos grupos.
- Formato de apresentação das tecnologias.
- Animações de entrada.
- Efeitos de hover.
- Distribuição dos elementos.
- Transições entre categorias.

A apresentação deverá ser dinâmica, evitando uma simples lista estática de tecnologias.

# 6. Projetos — Sistema de cartas interativas

A seção de projetos deverá ser uma das áreas de maior destaque do portfólio.

### Comportamento obrigatório

Os projetos deverão ser apresentados como cartas interativas.

**Estado inicial:**
- Cartas organizadas visualmente.
- Cada carta representando um projeto.
- Parte das cartas poderá ficar sobreposta, criando profundidade.

**Ao passar o mouse:**
- A carta deverá apresentar feedback visual.
- O movimento deverá ser suave.

**Ao clicar:**
- A carta selecionada deverá crescer significativamente.
- As demais cartas deverão se aproximar e ficar empilhadas.
- Parte de cada carta não selecionada deverá continuar visível.
- O projeto selecionado deverá receber destaque na composição.

### Informações dos projetos

As cartas deverão permitir apresentar:

- Nome do projeto.
- Descrição resumida.
- Imagem ou representação visual.
- Tecnologias utilizadas, quando pertinente.
- Link para GitHub nos projetos com repositório público.
- Identificação "Em andamento" nos projetos ainda em desenvolvimento.

Não criar links fictícios ou indicar como concluído um projeto que ainda esteja em desenvolvimento.

O Kiro poderá decidir a melhor disposição dos textos, imagens e informações dentro das cartas.

# 7. Carreira e experiências

Após a seção de projetos, deverá existir uma transição visual para minha trajetória profissional.

### Chamada principal

"Veja por onde eu já passei"

### Título da seção

"Minha carreira e experiências"

A seção deverá apresentar minha trajetória profissional, experiências, empresas e atividades desenvolvidas.

O Kiro poderá propor uma apresentação em formato de linha do tempo, cards ou outra solução visual que combine com o restante do projeto.

# 8. Contato

A última seção da página principal deverá ser dedicada ao contato.

Deverá apresentar formas de comunicação e acesso às minhas redes profissionais.

O Kiro poderá desenvolver a composição visual, animações e disposição dos elementos.

# 9. Página independente — Mais sobre mim

A opção "Mais sobre mim" deverá ser a única navegação que direciona para uma página separada.

### Conteúdo obrigatório

- Apresentação pessoal mais aprofundada.
- Textos dinâmicos.
- Área de mídia com vídeo relacionado a uma música favorita.
- Elementos que apresentem minha personalidade e interesses.

O Kiro terá liberdade para desenvolver a narrativa visual e as animações dessa página.

A página deverá manter a identidade visual do portfólio principal.

# 10. Navbar e navegação

A navegação deverá apresentar uma identidade própria.

### Interações obrigatórias

- Ao passar o mouse sobre um item, ele deverá crescer discretamente.
- Ao clicar, deverá apresentar uma expansão significativamente maior.
- A interação deverá ser suave.
- A navegação entre os projetos deverá respeitar o comportamento de cartas empilhadas definido anteriormente.
- "Mais sobre mim" deverá direcionar para uma página independente.

O Kiro poderá decidir o posicionamento, formato, espaçamento e demais características visuais da navbar.

# 11. Diretrizes técnicas e de qualidade

O projeto deverá respeitar:

- Responsividade para desktop, tablet e dispositivos móveis.
- Animações fluidas e sem travamentos.
- Boa organização dos componentes.
- Código reutilizável e de fácil manutenção.
- Hierarquia visual consistente.
- Boas práticas de desenvolvimento.
- Acessibilidade e respeito à preferência por redução de movimento.
- Otimização de imagens e recursos visuais.

A implementação deverá considerar o desempenho das animações, principalmente nas transições vinculadas ao scroll.

Utilizar Client Components apenas onde houver necessidade de interatividade, animações ou estado local, preservando os recursos do Next.js.

# 12. Materiais visuais

As imagens e demais materiais visuais serão fornecidos separadamente por mim.

Portanto:

- Não inventar fotografias pessoais.
- Não substituir imagens que serão fornecidas.
- Não utilizar imagens aleatórias como se fossem materiais definitivos.
- Preparar os componentes para receber os arquivos posteriormente.
- Utilizar placeholders provisórios quando necessário.

Os caminhos e nomes dos arquivos serão definidos conforme os materiais forem disponibilizados.

# 13. Critérios de validação da primeira versão

A primeira implementação será considerada adequada quando:

1. A primeira tela apresentar os elementos e animações de entrada especificados.
2. Os botões caírem uniformemente de cima para baixo.
3. O nome surgir de baixo para cima.
4. A transição azul acontecer progressivamente durante o scroll.
5. A expansão azul simular um líquido invadindo a tela.
6. A fotografia desaparecer com efeito de apagamento.
7. O nome desaparecer durante a transição.
8. As seções principais estiverem implementadas.
9. As cartas de projetos apresentarem o comportamento de seleção e empilhamento.
10. A página "Mais sobre mim" funcionar separadamente.
11. A experiência apresentar responsividade e desempenho adequados.

# 14. Instrução final ao Kiro

Implemente a primeira versão do portfólio seguindo esta especificação.

Não interprete os requisitos obrigatórios como sugestões. Eles representam o comportamento visual esperado para o projeto.

Para os elementos que não possuem especificação detalhada, utilize sua capacidade de propor soluções de design e desenvolvimento, priorizando uma experiência moderna, elegante e consistente.

Não simplifique as interações principais para animações genéricas.

Priorize especialmente:

1. A primeira tela.
2. A transição líquida azul.
3. O sistema de cartas dos projetos.
4. A experiência de navegação entre as seções.

Não adicione funcionalidades de backend ou infraestrutura desnecessárias.

Entregue uma implementação funcional, organizada e preparada para receber os materiais visuais que serão fornecidos posteriormente.

**Esta é a primeira versão da SPEC. O projeto será refinado iterativamente após a avaliação visual e funcional da implementação.**