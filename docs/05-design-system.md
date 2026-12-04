# Design System — "Verde garrafa e ouro"

Redesign de dez/2026. Substitui o sistema violeta anterior (extraído de
vinnisantos.com.br): o violeta saturado com gradientes e vidro era a marca
mais comum de interface gerada por IA. Todos os valores vivem em
`src/app/globals.css` — trocar a paleta é editar tokens, não componentes.

## Personalidade

Saúde séria, sem cara de clínica. Um chão verde-garrafa profundo, tinta de alto
contraste e **um** acento: ouro no escuro (e no site), verde no claro. Tipografia
grande e condensada nos títulos, texto calmo no corpo. Nada de gradiente, glow
ou painel de vidro em superfícies que rolam.

## Cor

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--background` | `#efeee6` papel quente | `#0b1d13` verde quase preto | chão da página |
| `--foreground` | `#10241a` | `#f2eedb` | texto principal |
| `--glass` (card) | `#fbfaf5` | `#11291b` | superfície de card — degrau de tom, sólido |
| `--surface-muted` | `#e5e5da` | `#08170f` | sidebar, trilhos, moldura externa |
| `--island` | `#133621` | `#1c3f29` | foco da tela: card "Agora", barra de navegação mobile |
| `--primary` | `#1a4a2e` verde | `#f4d96c` ouro | botão primário, item ativo, foco |
| `--gold` | `#e3bf4b` | `#f4d96c` | acento de marca |
| `--success-500` | `#4cb978` | `#62cc8e` | ação rápida (água, registrar), metas batidas |

Regras: uma cor de acento por tela. Superfícies se separam por degrau de tom e
sombra tingida (`--shadow-card`), não por bordas fortes. Sombra flutuante
(`--shadow-float`) só no que flutua de verdade: ilha de navegação, barra de ação,
sheets e diálogos. O site público (`.site-shell`) é sempre verde `#133621` com
tinta ouro `#f4d96c`, independente do tema do app.

## Tipografia

- **Família única: Archivo** (`next/font/google`, eixo `wdth` 62–125). Corpo em
  largura normal; títulos com `.font-display` = largura 62%, peso 800, caixa
  alta, entrelinha 0.9. Mesma ossatura no texto e no display.
- **Sem monoespaçada.** Números usam algarismos tabulares (`.tabular`; o utilitário
  `font-mono` também aponta para Archivo com `tabular-nums`).
- Títulos de página: `font-display text-[clamp(2.5rem,6vw,3.75rem)]`. Saudação do
  dashboard e número de destaque (proteína/calorias) também em display.
- `text-wrap: balance` em títulos e `pretty` em parágrafos (global).

## Espaço, raio, movimento

- `--radius: .75rem`; cards `rounded-2xl` (~1.3rem), focos `rounded-[1.75rem]`,
  badges quase quadrados (`rounded-md`). Botões sempre em pílula (`rounded-full`).
- Easing: `ease-premium` (`cubic-bezier(.32,.72,0,1)`) em interações,
  `ease-out-expo` em entradas e barras de progresso. Só `transform`/`opacity`.
- Botões encolhem ao toque (`active:scale-[0.97]`). Entradas de seção com
  `.rise-in` + `.rise-in-1..5` (escalonadas, uma vez). Tudo respeita
  `prefers-reduced-motion`.
- Grão de filme fixo e sutil no chão do app (`.app-ambient::before`).
- Ícones Lucide com traço 1.75 (global em `svg.lucide`).

## Componentes base (shadcn/ui re-temado)

- **Button:** pílula; `default` h-10, `lg` h-12, `icon` 40px. Primário com sombra
  tingida da própria cor.
- **Card:** `rounded-2xl bg-card shadow-card ring-1 ring-glass-border`, padding 20px.
- **Input:** h-11, `rounded-xl`, fundo `--input`, foco com anel suave da marca.
- **Progress:** trilho 8px, preenchimento animado.
- **Sheet/Dialog:** scrim translúcido com blur; sheet inferior com cantos de 28px
  e, no desktop, centralizado com largura máxima.
- `.bezel` / `.bezel-core`: moldura dupla (bandeja + núcleo) para blocos de destaque.

## Marca

`src/components/layout/logo.tsx`: quadrado verde-garrafa com o pulso (ECG) em
ouro + nome em Archivo condensado. A mesma peça em `src/app/icon.svg` e nos
ícones PWA (`src/app/pwa-icon/[size]`).

## Layout

- Desktop: sidebar fixa (`w-64`, fundo `--surface-muted`), módulos principais e
  secundários separados por espaço; item ativo = card claro com marcador.
  Conteúdo em `max-w-6xl`.
- Mobile: cabeçalho simples + **ilha** de navegação flutuante verde (item ativo
  em ouro) e barra de ação acima dela.
- Link "Pular para o conteúdo" no app e no site.

## Site público (`/site`)

Direção "a frase é o layout": o título "Perca peso, não músculo." ocupa a tela, e
o controle de proteína do próprio app muda o peso (eixo `wght`) da palavra
"músculo". Imagens: só telas do próprio app desenhadas em HTML
(`src/components/site/app-screens.tsx`, dados de exemplo) — nítidas em qualquer
tela e sempre sobre o produto; as mesmas aparecem no login/cadastro.
