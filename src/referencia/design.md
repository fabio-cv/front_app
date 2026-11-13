---
name: Gestão de Procedimentos
colors:
  surface: '#faf9f6'
  surface-dim: '#dbdad7'
  surface-bright: '#faf9f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f3f0'
  surface-container: '#efeeeb'
  surface-container-high: '#e9e8e5'
  surface-container-highest: '#e3e2df'
  on-surface: '#1b1c1a'
  on-surface-variant: '#3e4948'
  inverse-surface: '#2f312f'
  inverse-on-surface: '#f2f1ee'
  outline: '#6e7978'
  outline-variant: '#bec9c7'
  surface-tint: '#046a67'
  primary: '#005452'
  on-primary: '#ffffff'
  primary-container: '#0f6e6b'
  on-primary-container: '#9dede9'
  inverse-primary: '#85d4d0'
  secondary: '#625e59'
  on-secondary: '#ffffff'
  secondary-container: '#e5ded8'
  on-secondary-container: '#66625d'
  tertiary: '#7d3600'
  on-tertiary: '#ffffff'
  tertiary-container: '#a24800'
  on-tertiary-container: '#ffd7c3'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a1f1ec'
  primary-fixed-dim: '#85d4d0'
  on-primary-fixed: '#00201f'
  on-primary-fixed-variant: '#00504d'
  secondary-fixed: '#e8e1db'
  secondary-fixed-dim: '#ccc5bf'
  on-secondary-fixed: '#1e1b17'
  on-secondary-fixed-variant: '#4a4641'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb68e'
  on-tertiary-fixed: '#331200'
  on-tertiary-fixed-variant: '#763300'
  background: '#faf9f6'
  on-background: '#1b1c1a'
  surface-variant: '#e3e2df'
typography:
  headline-xl:
    fontFamily: Public Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Public Sans
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Public Sans
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 20px
  body-lg:
    fontFamily: Public Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  body-md:
    fontFamily: Public Sans
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Public Sans
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-mono-lg:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: -0.01em
  label-mono-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
  label-ui:
    fontFamily: Public Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.01em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

Este sistema de design destina-se a uma plataforma de gestão e tramitação de contratação pública sob o quadro legal do Código dos Contratos Públicos (CCP) em Portugal. A estética rejeita convenções de software comercial ou painéis de marketing: não recorre a ilustrações decorativas, animações exuberantes ou gradientes. 

O estilo adotado combina **Minimalismo Estrutural** e **Rigor Institucional**:
- **Personalidade:** Imparcial, meticuloso, focado na integridade dos dados e na eficiência operacional de juristas, técnicos de compras e júris de concurso.
- **Ambiente:** Fundo papel-quente contrastado com contentores brancos estanques, delimitados por linhas capilares (*hairlines*) de alta precisão.
- **Tom de Comunicação:** Português de Portugal formal e direto. A terminologia reflete estritamente os termos jurídicos da contratação pública (ex.: *Ato Público*, *Audiência Prévia*, *Relatório Preliminar*, *Adjudicação*).

## Colors

A paleta cromática privilegia a sobriedade ótica prolongada, reduzindo o cansaço visual em jornadas de análise documental intensa.

- **Superfície Base:** `#F7F6F3` (fundo geral da aplicação com tom mineral/papel arquivístico).
- **Contentores e Cartões:** `#FFFFFF` (branco puro para isolar blocos de trabalho e tabelas de dados).
- **Cor Primária:** `#0F6E6B` (verde-azulado profundo para estados ativos essenciais, separadores primários e ações deliberadas de confirmação).
- **Linhas Estruturais / Bordas:**
  - Primária (separação principal): `#E5E4DE`
  - Secundária (grelhas internas e tabelas): `#DCDAD5`
- **Tipografia e Texto:**
  - Texto principal: `#1C1917` (Stone 900)
  - Texto secundário/rótulos: `#57534E` (Stone 600)
  - Desativado/Suporte: `#A8A29E` (Stone 400)
- **Cores Semânticas de Estado dos Procedimentos:**
  - *Inicial / Preparação:* Fundo `#F5F5F4`, Texto `#57534E`, Borda `#E7E5E4`
  - *Publicação / Ato Público:* Fundo `#FEF3C7`, Texto `#B45309`, Borda `#FDE68A`
  - *Análise de Propostas / Júri:* Fundo `#E6F4F2`, Texto `#0F6E6B`, Borda `#B2DFDB`
  - *Adjudicação:* Fundo `#DCFCE7`, Texto `#15803D`, Borda `#BBF7D0`
  - *Cancelado / Deserto:* Fundo `#FEE2E2`, Texto `#B91C1C`, Borda `#FECACA`

## Typography

A hierarquia tipográfica privilegia a legibilidade legal e a diferenciação estrita entre prosa processual e identificadores técnicos:

- **Fonte de Interface (Public Sans):** Utilizada em todos os títulos, textos de formulários, relatórios e tabelas. Garante clareza institucional austera sem distorções visuais.
- **Fonte Monospaçada (JetBrains Mono):** Mandatória para a representação de identificadores de procedimentos (ex.: `CP/2024/0042`, `AD/2023/1109`), referências do Diário da República (DRE), NIFs das entidades proponentes, valores monetários em EUR e carimbos temporais de submissão de propostas.
- **Números Tabulares:** Todas as colunas numéricas de tabelas de propostas (preços contratuais, prazos de execução) devem utilizar `font-variant-numeric: tabular-nums` para alinhamento vertical perfeito.

## Layout & Spacing

O layout é gerido por uma grelha estruturada e contida que favorece a produtividade em monitores de escritório (resolução de referência 1440px a 1920px), adaptando-se a ecrãs portáteis de inspeção:

- **Grelha Principal:** 12 colunas fluidas com calha (*gutter*) padrão de `1rem` (16px) e margens externas de `1.5rem` (24px) a `2.5rem` (40px) em resoluções alargadas.
- **Painel Lateral de Navegação Operacional:** Largura fixa de 240px, ancorado à esquerda, contendo filtros estruturados por fase de contratação pública.
- **Área Central de Dados:** Contentores de grelha de densidade ajustável. O ritmo vertical assenta numa unidade base de 4px, priorizando distâncias moderadas que evitam o excesso de rolagem sem comprimir a leitura técnica de especificações.

## Elevation & Depth

Este sistema não utiliza sombras de projeção tridimensionais convencionais (*drop-shadows* difusas ou opacas). O rigor arquivístico é expresso exclusivamente através de planos e delimitações bidimensionais:

- **Contorno Capilar (*Hairline Borders*):** A separação de cartões, painéis suspensos e cabeçalhos faz-se com contornos estritos de `1px solid #E5E4DE` ou `#DCDAD5`.
- **Estratificação por Camadas Planas:** 
  - Camada 0 (Fundo do Canvas): `#F7F6F3`
  - Camada 1 (Cartões e Tabelas Estruturais): `#FFFFFF` delimitado por borda capilar.
  - Camada 2 (Paineis Deslizantes / *Drawers* de Detalhe do Concurso): `#FFFFFF` com borda esquerda de 1px `#DCDAD5` e sobreposição pura sem sombra.
- **Focos e Estados de Seleção:** Destacados por um contorno duplo plano (`outline: 2px solid #0F6E6B; outline-offset: 1px`), sem efeitos de brilho exterior.

## Shapes

A linguagem de formas é contida e sóbria:
- **Cantos Suaves (0.25rem / 4px):** Aplicado a campos de entrada de dados, cartões de procedimentos, caixas de diálogo e botões operacionais. Transmite precisão geométrica sem a agressividade de cantos vivos a 90 graus.
- **Pastilhas / Pílulas (*Full Rounded*):** Reservado estritamente para etiquetas de estado e de tipologia de procedimento (ex.: *Ajuste Direto*, *Concurso Público*), garantindo distinção imediata face aos botões de ação e campos interativos retangulares.

## Components

### Botões
- **Primário:** Fundo `#0F6E6B`, texto `#FFFFFF`, cantos de 4px, sem sombra. No estado *hover*, escurece ligeiramente para `#0C5654`. Usado para ações afirmativas de tramitação (ex.: "Publicar Anúncio", "Submeter Relatório").
- **Secundário / Neutro:** Fundo `#FFFFFF`, contorno de `1px solid #DCDAD5`, texto `#1C1917`. *Hover* com fundo `#F7F6F3`.
- **Destrutivo:** Fundo `#FFFFFF`, contorno `1px solid #FCA5A5`, texto `#B91C1C`. Usado para revogação da decisão de contratar ou anulação de fases.

### Pastilhas de Tipologia de Procedimento (*Quiet Tags*)
- Pastilhas compactas com cantos arredondados integrais (`rounded-full`), preenchimento horizontal de 8px e vertical de 2px.
- Fundo neutro suave (`#EFECE6`), texto discreto em tom ardósia (`#44403C`), tipografia `body-sm`. Sem borda evidente. Exemplos: *Concurso Público*, *Concurso Limitado por Prévia Qualificação*, *Ajuste Direto*, *Consulta Prévia*.

### Indicadores de Estado do Procedimento (*Status Badges*)
- Formato pílula com contorno fino de 1px a condizer com a cor semântica:
  - **Inicial:** Fundo `#F5F5F4`, texto `#57534E`, contorno `#E7E5E4`.
  - **Ato Público:** Fundo `#FEF3C7`, texto `#B45309`, contorno `#FDE68A`.
  - **Análise de Propostas:** Fundo `#E6F4F2`, texto `#0F6E6B`, contorno `#B2DFDB`.
  - **Adjudicação:** Fundo `#DCFCE7`, texto `#15803D`, contorno `#BBF7D0`.

### Cartões e Contentores
- Fundo obrigatório `#FFFFFF`, contorno perimetral `1px solid #E5E4DE`.
- Cabeçalhos de secção com divisória interna de `1px solid #F7F6F3` ou `#E5E4DE`.
- Preenchimento interno padrão de `1.5rem` (24px).

### Tabelas de Procedimentos e Propostas
- Linhas com altura de 44px para leitura compacta de dados.
- Linhas delimitadas por borda inferior de `1px solid #DCDAD5`. Sem linhas verticais.
- Cabeçalhos de tabela com fundo `#F7F6F3`, texto `#57534E` em caixa alta reduzida (11px, `font-weight: 600`).
- Colunas com códigos de procedimento ou valores financeiros renderizadas em `JetBrains Mono`.

### Campos de Entrada (*Inputs* e Seletores)
- Fundo `#FFFFFF`, borda de `1px solid #DCDAD5`, cantos de 4px, altura de 36px.
- Foco ativo: borda `#0F6E6B` com anel plano de 1px `#0F6E6B`.
- Rótulos sempre posicionados no topo do campo em `label-ui`, texto `#57534E`.