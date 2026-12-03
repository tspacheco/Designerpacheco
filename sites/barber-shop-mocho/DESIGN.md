---
name: Barber Shop Mocho
description: Duas portas, um mocho. Mapa de linha dourada sobre asfalto noturno para duas barbearias nas Caldas da Rainha.
colors:
  asfalto: "#0b0a08"
  asfalto-2: "#12100c"
  carvao: "#1a1712"
  ouro: "#d4ad57"
  ouro-vivo: "#ecc97a"
  ouro-fundo: "#c79f48"
  ouro-esc: "#6e5420"
  ambar: "#f4a63a"
  osso: "#efe8da"
  osso-2: "#cfc6b4"
  osso-3: "#a99f8b"
  tinta-ouro: "#2b2110"
  linha: "rgba(212,173,87,.32)"
  linha-forte: "rgba(212,173,87,.6)"
  linha-osso: "rgba(239,232,218,.14)"
  linha-campo: "rgba(239,232,218,.34)"
typography:
  display:
    fontFamily: "Anybody, 'Arial Narrow', sans-serif"
    fontSize: "clamp(58px, 8.6vw, 96px)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 58"
  headline:
    fontFamily: "Anybody, 'Arial Narrow', sans-serif"
    fontSize: "clamp(46px, 6.4vw, 88px)"
    fontWeight: 800
    lineHeight: 0.88
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 58"
  title:
    fontFamily: "Anybody, 'Arial Narrow', sans-serif"
    fontSize: "clamp(30px, 3.4vw, 44px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.02em"
    fontVariation: "'wdth' 62"
  numeral:
    fontFamily: "Anybody, 'Arial Narrow', sans-serif"
    fontSize: "clamp(64px, 8vw, 96px)"
    fontWeight: 400
    lineHeight: 0.85
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 132"
    fontFeature: "'tnum'"
  quote:
    fontFamily: "Anybody, 'Arial Narrow', sans-serif"
    fontSize: "clamp(22px, 2vw, 27px)"
    fontWeight: 600
    lineHeight: 1.22
    fontVariation: "'wdth' 85"
  lead:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.5vw, 20px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Onest, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  none: "0"
  ring: "50%"
  bolha: "2px 14px 14px 14px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "22px"
  lg: "28px"
  xl: "48px"
  cabecalho: "clamp(36px, 5vw, 60px)"
  seccao: "clamp(72px, 9vw, 128px)"
  margem-min: "20px"
  largura: "1240px"
components:
  button-ouro:
    backgroundColor: "{colors.ouro}"
    textColor: "{colors.asfalto}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "13px 22px"
    height: "50px"
  button-ouro-hover:
    backgroundColor: "{colors.ouro-vivo}"
    textColor: "{colors.asfalto}"
  button-linha:
    backgroundColor: "transparent"
    textColor: "{colors.osso}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "13px 22px"
    height: "50px"
  button-linha-hover:
    textColor: "{colors.ouro-vivo}"
  button-escuro:
    backgroundColor: "{colors.asfalto}"
    textColor: "{colors.ouro-vivo}"
    rounded: "{rounded.none}"
    padding: "13px 22px"
    height: "50px"
  button-escuro-hover:
    backgroundColor: "{colors.carvao}"
  opcao:
    backgroundColor: "{colors.asfalto-2}"
    textColor: "{colors.osso}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
    height: "48px"
  opcao-selected:
    backgroundColor: "{colors.ouro}"
    textColor: "{colors.asfalto}"
  campo:
    backgroundColor: "{colors.asfalto-2}"
    textColor: "{colors.osso}"
    rounded: "{rounded.none}"
    padding: "12px 14px"
    height: "52px"
  etiqueta:
    textColor: "{colors.osso}"
    rounded: "{rounded.none}"
    padding: "5px 10px"
  porta:
    backgroundColor: "{colors.asfalto-2}"
    rounded: "{rounded.none}"
    padding: "24px 24px 26px"
  bilhete:
    backgroundColor: "{colors.carvao}"
    rounded: "{rounded.none}"
    padding: "26px"
  bolha:
    backgroundColor: "{colors.asfalto-2}"
    textColor: "{colors.osso}"
    rounded: "{rounded.bolha}"
    padding: "16px 18px"
  campo-ouro:
    backgroundColor: "{colors.ouro-fundo}"
    textColor: "{colors.asfalto}"
---

# Design System: Barber Shop Mocho

<!-- Fonte de verdade: index.src.html (estilos em linha), construído para index.html por ferramentas/build.py, que só embute as fontes de _fontes/fontes.css. classica.html, na mesma pasta, é uma amostra de comparação noutro mundo (premium clássico) e fica fora deste sistema. -->

## Overview

**Creative North Star: "A Linha Dourada das Caldas"**

O site é um diagrama de transportes desenhado em folha de ouro sobre asfalto à noite. As duas lojas são estações numa mesma linha; cada página é uma paragem. O ouro não decora: traça percursos, marca paragens e assinala a única ação que importa, marcar pelo WhatsApp. Tudo o resto é asfalto, osso e fotografia real da casa.

A densidade é de cartaz de rua: títulos enormes em maiúsculas ultracondensadas, texto corrido calmo e legível, filetes finos em vez de caixas. Os marcadores de estação são olhos de mocho (anel dourado, pupila escura, íris âmbar quando a loja está aberta, pestanejar lento), e esse olho é a única ilustração do sistema. O movimento é de linha: a linha desenha-se ao carregar, varre a barra a cada mudança de página e a paragem atual acende-se.

O mundo recusa o padrão da categoria (vídeo em ecrã inteiro com sobreposição escura e «Marcar já», grelha de serviços em cartões com sombra). Recusa também qualquer segunda cor: o verde do WhatsApp foi retirado e o botão e a bolha da mensagem vivem em ouro e asfalto.

**Key Characteristics:**
- Um só metal: ouro sobre asfalto, texto em osso quente.
- Maiúsculas Anybody ultracondensadas para títulos e estações, expandidas para números; Onest para tudo o que se lê.
- Listas de destinos desenhadas como linhas de metro com anéis de estação.
- Cantos retos, filetes finos, zero sombras.
- Olho de mocho como marcador de estado vivo (aberta/fechada).
- Fotografia e vídeo reais da casa como única imagem.

## Colors

Um metal só, ouro em quatro intensidades, sobre um asfalto quase preto e quente, com osso para o texto.

### Primary
- **Folha de Ouro** (ouro): a linha, os anéis de estação, o botão principal, a opção selecionada, a barra de varrimento. É a cor da ação e do percurso, nunca de fundo de secção (exceto no campo dourado).
- **Ouro Aceso** (ouro-vivo): estado aceso. Hover do botão dourado, paragem atual na barra, ligações de texto («Marcar aqui», «Ver todos»), anel de foco, nome da estação em hover, rótulos «a confirmar».
- **Ouro Velho** (ouro-fundo): só o campo dourado das avaliações, onde o texto passa a asfalto. Um ouro ligeiramente mais fundo para que o asfalto mantenha contraste AA em texto grande e corrido.
- **Ouro Queimado** (ouro-esc): íris do olho com a loja fechada, contorno da bolha da mensagem, cor da barra de deslocamento.

### Secondary
- **Âmbar de Íris** (ambar): exclusivamente a íris do olho de mocho quando a loja está aberta. É sinal, não paleta.

### Neutral
- **Asfalto Noturno** (asfalto): fundo de todas as páginas, texto sobre ouro, pupila do olho.
- **Asfalto Molhado** (asfalto-2): superfície de portas, opções, campos e bolha; um degrau acima do chão.
- **Carvão** (carvao): bilhete de marcação, fundo de molduras de foto enquanto a imagem carrega.
- **Osso** (osso): texto principal e títulos.
- **Osso Gasto** (osso-2): texto secundário, moradas, leads, legendas. Mantém AA; não existe cinzento abaixo deste para texto.
- **Osso Pó** (osso-3): só placeholders de campos.
- **Tinta de Ouro** (tinta-ouro): texto secundário dentro do campo dourado (lead, notas, traduções).
- **Filete Dourado** (linha) e **Filete Forte** (linha-forte): divisórias com intenção (barra ao rolar, bilhete, cartão de loja, etiquetas; contorno do botão de linha e do controlo de vídeo).
- **Filete de Osso** (linha-osso): divisórias neutras entre secções, linhas de lista, passos do formulário.
- **Contorno de Campo** (linha-campo): contorno de opções, campos e filtros em repouso; suficientemente visível para marcar o alvo de toque.

### Named Rules
**The One Metal Rule.** Ouro é a única cor. Nenhum verde, azul ou vermelho, nem para o WhatsApp, nem para estados de sucesso: o botão do WhatsApp é dourado com o glifo em asfalto.

**The Amber Means Open Rule.** O âmbar aparece só na íris de uma loja aberta neste momento. Se a loja fecha, a íris volta a ouro queimado.

**The Gold Field Rule.** Um campo de ouro velho inteiro é reservado para a prova (avaliações reais do Google); dentro dele o texto é asfalto e tinta de ouro, e o foco passa a asfalto.

## Typography

**Display Font:** Anybody (com 'Arial Narrow', sans-serif), variável em peso e largura (wdth 50–150), embutida.
**Body Font:** Onest (com system-ui, sans-serif), variável, embutida.

**Character:** Anybody esticada a 58–62 % de largura dá a voz de letreiro de estação e de navalha; a mesma família a 132 % dá números largos e pesados de painel. Onest é neutra e calorosa, para ler no telemóvel sem esforço.

### Hierarchy
- **Display** (display): o único h1, em maiúsculas, partido em duas linhas com a segunda recuada 0,42 em; a palavra final em ouro.
- **Headline** (headline): títulos de secção h2, mesmo tratamento, segunda metade da frase em ouro. Fecho e «Em breve» sobem até 96–104px.
- **Title** (title): h3, nomes de estação (Loja 1, Loja 2 a 34–46px), legendas de passo do formulário (26px), cabeçalhos do rodapé (20px, tracking 0,06em, em ouro).
- **Numeral** (numeral): a nota do Google no campo dourado, numa só linha, máximo 96px (6rem). Algarismos tabulares.
- **Quote** (quote): citações verbatim de avaliações e do Instagram, Anybody média a 85–88 % de largura.
- **Lead** (lead): parágrafo de abertura de secção em osso gasto, máximo 36em.
- **Body** (body): texto corrido, respostas da FAQ até 60ch.
- **Label** (label): botões, opções, filtros, etiquetas, estado aberta/fechada; 14–16px, peso 600, caixa normal. O único rótulo em maiúsculas espaçadas (12,5px, tracking 0,16em) é o nome da linha sobre o traçado, «Caldas da Rainha», como num mapa de metro.

### Named Rules
**The Two Widths Rule.** Palavras em Anybody condensada (58–62 %), números em Anybody expandida (132 %). Nunca o contrário, nunca larguras intermédias para títulos.

**The Read In Onest Rule.** Tudo o que se lê em frase (leads, corpo, botões, moradas, legendas) é Onest. Anybody não desce abaixo de 20px.

## Layout

Coluna única centrada de 1240px no máximo, com margem lateral mínima de 20px (respeita as safe areas). Secções com respiração vertical de 72–128px, separadas por um filete de osso. O cabeçalho de secção é uma grelha de duas colunas a partir de 960px (título 1,15fr, lead 1fr, alinhados pela base), uma coluna abaixo.

O primeiro ecrã de Casa: barra fixa (68px) com marca, paragens, PT/EN/FR e Marcar; título à esquerda e lead + ações à direita; por baixo, a faixa de filme em cinemascope 2,45:1 limitada à largura do conteúdo (4:3 a toda a largura abaixo de 760px). As estações sobrepõem-se ao bordo inferior do filme (margem negativa de 160px, 118px no telemóvel) sobre um gradiente para asfalto, ligadas pela linha dourada; cada estação tem estado vivo e «Marcar aqui».

Pontos de quebra observados: 440, 560, 760, 900, 960–1000 e 1120px (a barra mostra as paragens só a partir de 1120px; abaixo há menu de ecrã inteiro). Abaixo de 900px aparece a barra inferior fixa de três ações. Grelhas: portas 2 colunas a partir de 900px, serviços e avaliações 3, galeria em colunas 2→4, factos 3.

### Named Rules
**The Line Rule.** Qualquer lista de destinos é uma linha de metro: um traço dourado vertical ou horizontal com anéis de estação (barra de paragens, menu, índice de paragens, lista de serviços). Paragens que ainda não existem usam linha e anel tracejados.

## Elevation & Depth

Sistema plano. Não existe nenhuma sombra (nem box-shadow nem text-shadow). A profundidade vem de três degraus tonais de asfalto (asfalto, asfalto-2, carvão), de filetes dourados ou de osso, do gradiente que funde o fundo do filme no asfalto, e do desfoque da barra fixa (fundo asfalto a 86 % com blur de 12px). A moldura do retrato de loja é um contorno dourado deslocado 14px, não uma sombra.

### Named Rules
**The No-Shadow Rule.** Nada flutua. Se algo precisa de se destacar, ganha um filete dourado ou sobe um degrau tonal.

## Shapes

Cantos retos em tudo o que é retângulo (botões, campos, cartões, fotos, etiquetas). O círculo pertence só à linguagem do mapa: anéis de estação, olhos de mocho, numeração dos passos, marcadores de lista. A única curva fora disso é a bolha da mensagem do WhatsApp, com o canto superior esquerdo quase reto, como uma mensagem enviada. Filetes de 1–2,5px; a linha principal tem 3px com terminações redondas e um desvio em trapézio ao meio.

### Named Rules
**The Square Corner Rule.** Raio zero em retângulos. Círculos só para estações e marcadores; a bolha da mensagem é a única exceção.

## Components

### Buttons
Diretos e pesados, como uma placa de rua.
- **Shape:** retos (raio 0), altura mínima 50px, contorno 1,5px.
- **Primary (ouro):** ouro com texto asfalto, Onest 600 16px, glifo do WhatsApp em asfalto à esquerda quando a ação acaba no WhatsApp.
- **Hover / Focus:** ouro aceso; ao premir desce 1px. Foco: contorno de 2px em ouro aceso com 3px de afastamento (asfalto dentro do campo dourado).
- **Linha:** transparente, contorno filete forte, texto osso; em hover contorno ouro e texto ouro aceso.
- **Escuro:** asfalto com texto ouro aceso, para usar sobre o campo dourado; hover carvão.
- **Seta:** ligação de texto em ouro aceso com seta que avança 4px em hover; é o «Marcar aqui» de cada estação.

### Chips
- **Opções do formulário e filtros:** retângulos retos em asfalto molhado com contorno de campo, 48px de altura (44px nos filtros); hover contorno ouro; selecionado em ouro cheio com texto asfalto.
- **Etiquetas:** texto 14px 600 com filete dourado, sem fundo. Na galeria, a etiqueta é um bloco ouro com texto asfalto no canto da foto.

### Cards / Containers
- **Porta (loja):** asfalto molhado, filete de osso que passa a filete forte em hover, foto 4:3 com zoom lento de 3,5 %, topo com olho, nome da estação e estado.
- **Bilhete (resumo da marcação):** carvão com filete dourado, 26px de padding, fixo ao rolar no desktop; contém a bolha com a mensagem e o botão do WhatsApp a toda a largura.
- **Cartão de loja (contactos):** só filete dourado, sem fundo.
- **Shadow Strategy:** nenhuma (ver Elevation & Depth).

### Inputs / Fields
- **Style:** retos, 52px, asfalto molhado, contorno de campo de 1,5px, texto osso 17px, placeholder osso pó.
- **Focus:** contorno passa a ouro.

### Navigation
- **Barra:** fixa, translúcida com desfoque; ganha filete dourado inferior ao rolar. As paragens são ligações Onest 14,5px sobre um traço dourado fino, cada uma com um anel de 9px; a paragem atual acende (anel cheio, texto ouro aceso). Seletor PT/EN/FR com o ativo contornado.
- **Varrimento:** a cada mudança de página uma linha dourada de 2px varre a largura sob a barra (0,7s).
- **Menu móvel:** ecrã inteiro em asfalto, linha dourada vertical com anéis de 16px e paragens em display 40px, moradas por baixo das lojas.
- **Barra inferior móvel:** três ações (WhatsApp em ouro, ligar, direções) com 58px, separadas por filetes dourados.

### Olho de Mocho (marcador de estação)
Anel dourado, íris, pupila asfalto e brilho em osso, desenhado em SVG reutilizável (40–64px). Aberta: íris âmbar, pupila contrai, pestaneja a cada 7s (a Loja 2 desfasada 1,3s). Fechada: íris ouro queimado, pupila dilata, sem pestanejar.

### Linha de Rota
Traço dourado de 3px entre as duas estações com um desvio em trapézio e o nome da linha num rótulo recortado ao centro. Desenha-se em 1,6s ao carregar; as estações entram em sequência (esquerda a 0,25s, direita quando a linha chega). Abaixo de 760px a linha esconde-se e as estações ficam lado a lado.

### Campo Dourado (avaliações)
Banda em ouro velho com nota numeral numa linha, estrelas em asfalto e três citações verbatim separadas por filetes de asfalto a 30 %.

## Do's and Don'ts

### Do:
- **Do** usar ouro só para percurso, paragem e ação; o resto é asfalto, osso e fotografia real.
- **Do** desenhar qualquer lista de destinos como linha dourada com anéis de estação; tracejado para o que ainda não existe.
- **Do** escrever títulos em Anybody 800 a 58 % de largura, em maiúsculas, com a parte final da frase em ouro.
- **Do** mostrar o estado das lojas no olho de mocho: íris âmbar e pestanejar quando aberta.
- **Do** marcar dados por confirmar com o rótulo «a confirmar» em ouro aceso, 0,88em, peso 500.
- **Do** manter alvos de toque de 44px no mínimo e foco visível em ouro aceso (asfalto sobre ouro).
- **Do** respeitar prefers-reduced-motion: a linha aparece já desenhada e as estações já visíveis.

### Don't:
- **Don't** introduzir verde ou qualquer segunda cor, nem no WhatsApp.
- **Don't** usar sombras ou cartões elevados; destaca com filete ou degrau tonal.
- **Don't** arredondar retângulos; o único raio é a bolha da mensagem.
- **Don't** usar âmbar fora da íris de uma loja aberta.
- **Don't** usar texto cinzento abaixo de osso gasto (osso pó só em placeholders).
- **Don't** pôr o filme em ecrã inteiro com sobreposição escura e botão por cima; o filme é uma faixa 2,45:1 na largura do conteúdo, com as estações no bordo inferior.
- **Don't** fazer a nota do Google ocupar mais de uma linha nem passar de 96px.
