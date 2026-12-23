# CapyPlay — Sistema Visual & Brand Design System

> **DIRETRIZ OBRIGATÓRIA DE GOVERNANÇA**
>
> Você deve seguir rigorosamente o `DESIGN_SYSTEM.md`.
>
> Não invente novas cores, fontes, espaçamentos, estilos de botões ou componentes sem autorização.
>
> Não utilize layouts genéricos de landing pages.
>
> Cada página deve manter a mesma identidade visual, mas ter uma composição adequada à sua finalidade.
>
> Priorize consistência, personalidade e qualidade visual.

---

## 1. Logo (SVG e PNG)

A marca **CapyPlay** combina a personalidade carismática e relaxada da capivara (usando fones de ouvido) com o dinamismo do botão *Play* em um triângulo de cantos arredondados.

### Variações Oficiais
| Variação | Uso Recomendado | Formatos de Entrega |
| :--- | :--- | :--- |
| **Logo Principal (Vertical)** | Splash screens, telas de login, apresentações e materiais institucionais. | `capyplay-logo-main.svg`, `capyplay-logo-main.png` (@1x, @2x, @3x) |
| **Logo Horizontal** | Header desktop, rodapés e barras de navegação. | `capyplay-logo-horizontal.svg`, `capyplay-logo-horizontal.png` |
| **Ícone / App Icon** | Ícone de aplicativo (iOS/Android/Smart TV), favicon e avatar de redes sociais. | `capyplay-icon.svg`, `capyplay-icon-512.png`, `favicon.ico` |
| **Versão Monocromática** | Marcas d'água, fundos fotográficos complexos ou impressão em uma cor. | `capyplay-mono-white.svg`, `capyplay-mono-dark.svg` |

### Especificações Técnicas de Exportação
- **SVG (Web & App):** Sempre otimizado (SVGO), com `viewBox` explícito, sem atributos fixos de `width`/`height` no root para permitir escalabilidade fluida via CSS.
- **PNG (Fallback & Stores):** Fundo transparente, perfil de cor `sRGB`, exportado em resoluções `1024x1024px` (App Icon) e `2000px` de largura mínima para versões horizontais/principais.

---

## 2. Cores (HEX e Variáveis CSS)

A paleta foi construída para ambientes *Dark Mode* nativos de plataformas de streaming, garantindo alto contraste, conforto visual em sessões longas e pontos focais vibrantes.

### Paleta Oficial
| Nome | HEX | Variável CSS | Função |
| :--- | :--- | :--- | :--- |
| **Deep Navy** | `#0B0D17` | `--bg-dark` | Fundo principal da aplicação |
| **Card Dark Blue** | `#161B2E` | `--bg-card` | Superfícies elevadas, cards, modais e menus |
| **Brand Orange** | `#FF6600` | `--primary-orange` | Ação primária (CTAs), destaques ativos e marca |
| **Warm Coral** | `#FF9500` | `--accent-coral` | Estados de hover, acentos quentes e avaliações (estrelas) |
| **Electric Teal** | `#00F5D4` | `--neon-cyan` | Ações secundárias, ícones ativos, badges e feedback |
| **Pure White** | `#FFFFFF` | `--white` | Títulos, textos principais e alto contraste |
| **Muted Slate** | `#94A3B8` | `--text-muted` | Sinopses, legendas, metadados e placeholders |
| **Subtle Border** | `#242B42` | `--border-subtle` | Divisórias e contornos sutis de cards/inputs |

### Variáveis CSS (`tokens.css`)
```css
:root {
  /* Fundos e Superfícies */
  --bg-dark: #0B0D17;
  --bg-card: #161B2E;
  --border-subtle: #242B42;

  /* Cores da Marca e Acento */
  --primary-orange: #FF6600;
  --accent-coral: #FF9500;
  --neon-cyan: #00F5D4;

  /* Tipografia */
  --white: #FFFFFF;
  --text-muted: #94A3B8;

  /* Espaçamento Base (Múltiplos de 4px/8px) */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;

  /* Raios de Borda */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;
}
```

---

## 3. Fontes (Famílias e Pesos)

A tipografia une geometria moderna e legibilidade amigável, funcionando perfeitamente em telas de celular, desktop e Smart TVs.

### Famílias Recomendadas
- **Display & Títulos:** `Outfit` (Google Fonts)
- **Interface & Corpo de Texto:** `Urbanist` (Google Fonts)

### Pesos Autorizados
- **Bold (`700`):** Títulos principais (`H1`, `H2`), botões primários e logotipo tipográfico.
- **SemiBold (`600`):** Subtítulos, títulos de cards e itens de menu ativos.
- **Medium (`500`):** Botões secundários, badges, tags e labels.
- **Regular (`400`):** Corpo de texto, sinopses e metadados.

### Escala Tipográfica
| Nível | Família | Peso | Tamanho (Desktop / Mobile) | Line-Height |
| :--- | :--- | :--- | :--- | :--- |
| **H1 (Hero)** | `Outfit` | `700` | `48px` / `32px` | `1.15` |
| **H2 (Seções)** | `Outfit` | `700` | `24px` / `20px` | `1.25` |
| **H3 (Cards)** | `Outfit` | `600` | `18px` / `16px` | `1.30` |
| **Body** | `Urbanist` | `400` | `16px` / `14px` | `1.50` |
| **Caption / Tag** | `Urbanist` | `500` | `12px` / `12px` | `1.40` |

---

## 4. Ícones (Biblioteca e Estilo)

Os ícones complementam a linguagem suave e moderna da marca, sem pesar visualmente sobre os pôsteres e thumbnails.

- **Biblioteca Oficial:** [Lucide Icons](https://lucide.dev/) (ou Phosphor Icons na variante *Regular*).
- **Estilo:** Traço linear suave (*outline*), sem preenchimento sólido (exceto em estados ativos específicos como "Favorito" ou ícone de Play).
- **Espessura do Traço (`stroke-width`):** `2px` fixo.
- **Pontas e Cantos:** Arredondados (`stroke-linecap="round"`, `stroke-linejoin="round"`).
- **Tamanhos Padrão:** `16px` (inline/tags), `20px` (botões/menus), `24px` (navegação principal).
- **Cores:** `--neon-cyan` para destaque de interface, `--primary-orange` para item ativo na navegação, e `--white` / `--text-muted` para controles neutros.

---

## 5. Componentes UI

Todos os componentes devem respeitar a hierarquia de contraste sobre `--bg-dark` e `--bg-card`.

### Botões
1. **Botão Primário (`Assistir Agora`)**
   - **Fundo:** `--primary-orange` (`#FF6600`)
   - **Texto & Ícone:** `--white` (`#FFFFFF`), `Outfit Bold 700`, caixa alta (`uppercase`) com `letter-spacing: 0.04em`.
   - **Formato:** `--radius-pill` (`9999px`), padding `12px 24px`.
   - **Hover / Active:** Transição para `--accent-coral` (`#FF9500`) com leve elevação (`transform: translateY(-1px)`).

2. **Botão Secundário (`Favoritos` / `Detalhes`)**
   - **Fundo:** Transparente (ou `rgba(0, 245, 212, 0.08)` no hover).
   - **Borda:** `1.5px solid var(--neon-cyan)`.
   - **Texto & Ícone:** `--white` com ícone em `--neon-cyan`.
   - **Formato:** `--radius-pill` (`9999px`), padding `12px 24px`.

### Cards de Conteúdo / Filme
- **Superfície:** `--bg-card` (`#161B2E`) com borda `1px solid var(--border-subtle)` e `--radius-md` (`12px`).
- **Estrutura:** Thumbnail com proporção `16:9` (destaques/episódios) ou `2:3` (pôsteres de catálogo), ícone de Play centralizado no hover, título em `H3`, sinopse limitada a 2 linhas (`--text-muted`), avaliação com estrela em `--accent-coral` e badge de categoria em formato pílula com borda sutil.
- **Interação:** No hover, a borda muda para `--primary-orange` ou `--neon-cyan` (conforme o contexto) e a imagem aplica um zoom sutil (`scale(1.03)` com `overflow: hidden`).

### Menus e Navegação
- **Header Superior (Desktop):** Altura `72px`, fundo `--bg-dark` com transparência e blur (`backdrop-filter: blur(12px)`). Contém Logo Horizontal à esquerda, links de navegação (`Início`, `Filmes`, `Séries`, `Ao Vivo`) ao centro, e barra de busca + avatar do perfil à direita. O link ativo recebe cor `--primary-orange`.
- **Sidebar Lateral (Desktop App):** Largura `220px`, fundo `--bg-card`, ícones alinhados à esquerda com texto em `Urbanist Medium`.
- **Bottom Navigation (Mobile):** Altura `64px`, fixo na base, fundo `--bg-card` com borda superior `--border-subtle`, contendo até 4 itens principais (`Início`, `Filmes`, `Buscar`, `Perfil`).

---

## 6. Layout (Desktop e Mobile)

O layout da CapyPlay prioriza a descoberta imediata de conteúdo audiovisual. **Nunca utilize estruturas genéricas de landing pages corporativas** (como blocos repetitivos de texto + imagem alternados).

### Breakpoints
- **Mobile:** `320px` a `767px` (Grid de 4 colunas, margem lateral `16px`, gutter `12px`).
- **Tablet:** `768px` a `1023px` (Grid de 8 colunas, margem lateral `24px`, gutter `16px`).
- **Desktop:** `1024px+` (Grid de 12 colunas, largura máxima do container `1440px`, margem lateral `32px`, gutter `24px`).

### Composição por Plataforma
- **Desktop:** Hero Banner imersivo ocupando a dobra inicial (com título em `H1`, sinopse curta e CTAs Primário + Secundário), seguido por carrosséis horizontais de conteúdo (`Continuar Assistindo`, `Populares`, `Em Alta`).
- **Mobile:** Header compacto (Logo + Busca + Notificações), Card Hero verticalizado com botão Play central em destaque, carrosséis com rolagem horizontal fluida (*scroll-snap*) e navegação fixa na parte inferior.

---

## 7. Identidade e Regras de Utilização

### Área de Proteção (Respiro)
- A área mínima de proteção ao redor do logotipo é definida por **`1X`**, onde **`X` equivale à altura da letra "C"** do logotipo **CapyPlay**.
- Nenhum elemento gráfico, texto ou borda de tela deve invadir essa zona.

### Tamanho Mínimo
- **Digital:** `32px` de altura para a versão Horizontal e `24px` para o Ícone/App Icon.
- **Impresso:** `15mm` de altura mínima para garantir a legibilidade dos detalhes do mascote.

### O que Fazer (Do's) vs. O que Não Fazer (Don'ts)
- **FAÇA:** Aplique o logotipo preferencialmente sobre `--bg-dark` (`#0B0D17`) ou `--bg-card` (`#161B2E`).
- **FAÇA:** Mantenha a proporção original do mascote e da tipografia em todos os redimensionamentos.
- **NÃO FAÇA:** Não distorça, estique ou incline o logotipo.
- **NÃO FAÇA:** Não altere as cores oficiais da capivara, dos fones ou do triângulo de Play.
- **NÃO FAÇA:** Não adicione sombras projetadas pesadas, contornos extras ou efeitos de brilho neon artificiais sobre o logotipo.
- **NÃO FAÇA:** Não aplique o logotipo colorido sobre fundos laranjas ou muito poluídos que prejudiquem o contraste.