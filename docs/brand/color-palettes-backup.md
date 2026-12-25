# Sunset Studio — Color Palettes Backup

Reference snapshots of previous Sunset Studio colorways so any palette can be restored cleanly at any time.

---

## Palette v1 — Original Warm Canvas, Mineral Aqua & Bright Coral

*Used from initial build through the left-aligned & mobile layout milestones.*

### Core Tokens (`src/app/globals.css`)
```css
--color-canvas: #F5F4ED;
--color-sand: #ECE8E1;
--color-border-subtle: #C8C2B6;
--color-border-hairline: rgba(53, 30, 28, 0.08);
--color-espresso: #351E1C;
--color-terracotta: #733635;
--color-terracotta-muted: rgba(115, 54, 53, 0.55);
--color-taupe: #7B716A;
--color-coral: #FF6037;
--color-coral-muted: rgba(255, 96, 55, 0.09);
--color-aqua: #A0C9CB;
--color-aqua-muted: rgba(160, 201, 203, 0.33);
--color-frosted-white: rgba(255, 255, 255, 0.8);
```

### Section & Card Gradients (`src/app/globals.css`)
```css
.bg-gradient-coral {
  background-image: linear-gradient(90deg, #F5F4ED 0%, #F9BCA8 55%, #ECE8E1 100%);
}

.bg-gradient-aqua {
  background-image: linear-gradient(90deg, #F5F4ED 0%, #C2DAD9 55%, #ECE8E1 100%);
}

.bg-gradient-stone {
  background-image: linear-gradient(90deg, #F5F4ED 0%, #D7C8C3 55%, #ECE8E1 100%);
}

.bg-gradient-talk {
  background-image: linear-gradient(90deg, #F5F4ED 0%, #ECE8E1 55%, #F9BCA8 100%);
}

.bg-gradient-contact-card {
  background-image: linear-gradient(108deg, #E2EEEC 0%, #F1EEE6 48%, #F7C7B6 100%);
}

.bg-section-coral {
  background-image: linear-gradient(90deg, #F5F4ED 0%, #F7DFD6 55%, #EFECE5 100%);
}

.bg-section-aqua {
  background-image: linear-gradient(90deg, #F5F4ED 0%, #DFECEA 55%, #EFECE5 100%);
}

.bg-section-orbit {
  background-color: #F5F4ED;
  background-image:
    linear-gradient(
      180deg,
      #F5F4ED 0%,
      rgba(245, 244, 237, 0) 8%,
      rgba(245, 244, 237, 0) 92%,
      #F5F4ED 100%
    ),
    linear-gradient(
      120deg,
      rgba(160, 201, 203, 0.22) 0%,
      #F5F4ED 50%,
      rgba(255, 96, 55, 0.1) 100%
    );
}

.bg-hero-glows {
  background-image:
    radial-gradient(ellipse 33.3% 105.9% at 50% 110%, rgba(115, 54, 53, 0.06) 0%, rgba(115, 54, 53, 0) 100%),
    radial-gradient(ellipse 79.2% 105.9% at 105% -5%, rgba(160, 201, 203, 0.1) 0%, rgba(160, 201, 203, 0.07) 50%, rgba(160, 201, 203, 0) 100%),
    radial-gradient(ellipse 112.5% 70.6% at -8% 110%, rgba(255, 96, 55, 0.1) 0%, rgba(255, 96, 55, 0.08) 50%, rgba(255, 96, 55, 0) 100%);
}
```

### Component & Asset Accents
- **What We Build (`src/components/sections/what-we-build.tsx`):**
  - Connector coral: `#FF6037` · Connector aqua: `#6FA9AD`
  - Soft aqua badges/cards: `#E4EEEC`, `#E5EEEC`
- **3 Diagrams (`admin-intake-diagram.tsx`, `swg-survey-diagram.tsx`, `warranty-claims-diagram.tsx`):**
  - Coral: `#FF6037` · Aqua: `#A0C9CB` · Surface: `#F5F4ED` · Card border: `#ECECDC` · Text: `#351E1C` / `#733635`
- **Logo (`public/assets/logo.svg`, `src/app/icon.svg`):**
  - Sky gradient: `#F2683C` → `#F69271` → `#F9BCA5`
  - Water gradient: `#B8D2CE` → `#8DB2B6` → `#699399`

---

## Palette v2 — Amsterdam Dusk Purple-Blue & Soft Sunset Orange

*Intermediate test shift toward twilight blue-violet and softer sunset coral on `#F5F4ED` canvas.*

### Core Tokens (`src/app/globals.css`)
```css
--color-canvas: #F5F4ED;
--color-sand: #ECE8E1;
--color-border-subtle: #C8C2B6;
--color-espresso: #351E1C;
--color-terracotta: #733635;
--color-taupe: #7B716A;
--color-coral: #E67650;
--color-coral-muted: rgba(230, 118, 80, 0.1);
--color-aqua: #A2ACC9;
--color-aqua-muted: rgba(162, 172, 201, 0.3);
```

### Section & Card Gradients (`src/app/globals.css`)
- `.bg-gradient-coral`: `linear-gradient(90deg, #F5F4ED 0%, #F1C0AC 55%, #ECE8E1 100%)`
- `.bg-gradient-aqua`: `linear-gradient(90deg, #F5F4ED 0%, #C8CEE0 55%, #ECE8E1 100%)`
- `.bg-gradient-stone`: `linear-gradient(90deg, #F5F4ED 0%, #D7C8C3 55%, #ECE8E1 100%)`
- `.bg-gradient-talk`: `linear-gradient(90deg, #F5F4ED 0%, #ECE8E1 55%, #F1C0AC 100%)`
- `.bg-gradient-contact-card`: `linear-gradient(108deg, #E0E3F0 0%, #EFECE6 48%, #F1C4B2 100%)`
- `.bg-section-coral`: `linear-gradient(90deg, #F5F4ED 0%, #F4DFD5 55%, #EFECE5 100%)`
- `.bg-section-aqua`: `linear-gradient(90deg, #F5F4ED 0%, #E3E5F0 55%, #EFECE5 100%)`
- `.bg-section-orbit`: `rgba(162, 172, 201, 0.24)` → `#F5F4ED` → `rgba(230, 118, 80, 0.11)`
- `.bg-hero-glows`: `rgba(162, 172, 201, 0.14 / 0.09)` + `rgba(230, 118, 80, 0.1 / 0.07)`

### Component & Asset Accents
- **What We Build:** Connector coral `#E67650`, twilight `#7E89B0`, soft chips `#E7E9F2`
- **3 Diagrams:** Coral `#E67650`, twilight `#A2ACC9`
- **Logo (`logo.svg`, `icon.svg`):** Sky `#E27450 → #EC9A7C → #F3C2AE`, Water `#B9C0D8 → #8E98B8 → #6D789C`

---

## Palette v3 — Crisp Warm White, Sunset Orange & Calm Twilight Blue

*Clean near-white `#FCFBF9` canvas, neutral dark charcoal ink, soft sunset orange, and restrained twilight blue (with minimal rose bridge).*

### Core Tokens (`src/app/globals.css`)
```css
--color-canvas: #FCFBF9;
--color-sand: #F4F1EE;
--color-border-subtle: #DCD6D0;
--color-border-hairline: rgba(38, 33, 38, 0.08);
--color-espresso: #262126;
--color-terracotta: #5D5459;
--color-terracotta-muted: rgba(93, 84, 89, 0.58);
--color-taupe: #7C7479;
--color-coral: #EE7B48;
--color-coral-muted: rgba(238, 123, 72, 0.11);
--color-aqua: #94A3C8;
--color-aqua-muted: rgba(148, 163, 200, 0.28);
--color-frosted-white: rgba(255, 255, 255, 0.86);
```

### Section & Card Gradients (`src/app/globals.css`)
- `.bg-gradient-coral`: `linear-gradient(90deg, #FCFBF9 0%, #F9D7C4 55%, #F4F1EE 100%)`
- `.bg-gradient-aqua`: `linear-gradient(90deg, #FCFBF9 0%, #D4DCEE 55%, #F4F1EE 100%)`
- `.bg-gradient-stone`: `linear-gradient(90deg, #FCFBF9 0%, #E7DFDC 55%, #F4F1EE 100%)`
- `.bg-gradient-talk`: `linear-gradient(90deg, #FCFBF9 0%, #F4F1EE 55%, #F9D7C4 100%)`
- `.bg-gradient-contact-card`: `linear-gradient(108deg, #E6EBF6 0%, #F8EEEF 48%, #FBD9C6 100%)`
- `.bg-section-coral`: `linear-gradient(90deg, #FCFBF9 0%, #FBF1EB 52%, #F8F5F3 100%)`
- `.bg-section-aqua`: `linear-gradient(90deg, #FCFBF9 0%, #EEF1F8 52%, #F7F7FA 100%)`
- `.bg-section-orbit`: `rgba(148, 163, 200, 0.17)` → `rgba(223, 104, 142, 0.04)` → `#FCFBF9` → `rgba(238, 123, 72, 0.09)`
- `.bg-hero-glows`: `rgba(223, 104, 142, 0.04)` + `rgba(148, 163, 200, 0.13 / 0.07)` + `rgba(238, 123, 72, 0.1 / 0.06)`

### Component & Asset Accents
- **What We Build:** Connector coral `#EE7B48`, twilight `#7A8BB5`, dark `#262126`, soft chips `#EDF0F7`
- **3 Diagrams:** Surface `#FCFBF9`, neutral `#EFECE8`, borders `#DCD6D0`/`#DFDAD5`, ink `#262126`/`#5D5459`, coral `#EE7B48`, twilight `#94A3C8`
- **Logo (`logo.svg`, `icon.svg`):** Sky `#EE7B48 → #EEA08B → #F9D2BE`, Water `#BFC8DE → #94A3C8 → #6B7CA4`

---

## Palette v4 — Honey Horizon (Golden Hour)

*Warm sunlit `#FDFBF5` canvas, roasted espresso `#382619` ink, amber-copper `#D9822B` / `#C3722C`, and golden honey `#F2B447`.*

### Core Tokens (`src/app/globals.css`)
```css
--color-canvas: #FDFBF5;
--color-sand: #F6EFE0;
--color-border-subtle: #DFD2BC;
--color-espresso: #382619;
--color-terracotta: #6D4E37;
--color-taupe: #8A7460;
--color-coral: #D9822B;
--color-aqua: #F2B447;
```

### Section & Card Gradients (`src/app/globals.css`)
- `.bg-gradient-coral`: `linear-gradient(90deg, #FDFBF5 0%, #F7D498 55%, #F6EFE0 100%)`
- `.bg-gradient-aqua`: `linear-gradient(90deg, #FDFBF5 0%, #FCE9B8 55%, #F6EFE0 100%)`
- `.bg-gradient-stone`: `linear-gradient(90deg, #FDFBF5 0%, #EAD4BD 55%, #F6EFE0 100%)`
- `.bg-gradient-contact-card`: `linear-gradient(108deg, #FFF3D4 0%, #FBF0DF 48%, #F4CFA3 100%)`
- **Logo (`logo.svg`, `icon.svg`):** Sky `#C3722C → #E59A3D → #F7D388`, Water `#F5DFB0 → #DFAF60 → #A86E34`
