---
name: Warung Modern Raw & Lively
colors:
  surface: '#fff8f6'
  surface-dim: '#f6d2cb'
  surface-bright: '#fff8f6'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e5'
  surface-container-high: '#ffe2dc'
  surface-container-highest: '#fedbd3'
  on-surface: '#291713'
  on-surface-variant: '#5d403b'
  inverse-surface: '#412b26'
  inverse-on-surface: '#ffede9'
  outline: '#916f69'
  outline-variant: '#e6bdb6'
  surface-tint: '#bf0904'
  primary: '#bb0401'
  on-primary: '#ffffff'
  primary-container: '#e02a1b'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb4a8'
  secondary: '#2e6a39'
  on-secondary: '#ffffff'
  secondary-container: '#aeefb1'
  on-secondary-container: '#336f3d'
  tertiary: '#765700'
  on-tertiary: '#ffffff'
  tertiary-container: '#946f00'
  on-tertiary-container: '#fffcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad4'
  primary-fixed-dim: '#ffb4a8'
  on-primary-fixed: '#410000'
  on-primary-fixed-variant: '#930100'
  secondary-fixed: '#b1f2b4'
  secondary-fixed-dim: '#96d69a'
  on-secondary-fixed: '#002108'
  on-secondary-fixed-variant: '#135224'
  tertiary-fixed: '#ffdf9e'
  tertiary-fixed-dim: '#f9bd11'
  on-tertiary-fixed: '#261a00'
  on-tertiary-fixed-variant: '#5b4300'
  background: '#fff8f6'
  on-background: '#291713'
  surface-variant: '#fedbd3'
typography:
  display-hero:
    fontFamily: Bricolage Grotesque
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 60px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Bricolage Grotesque
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 38px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Bricolage Grotesque
    fontSize: 24px
    fontWeight: '800'
    lineHeight: 30px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Bricolage Grotesque
    fontSize: 20px
    fontWeight: '800'
    lineHeight: 26px
    letterSpacing: 0em
  price-lg:
    fontFamily: Bricolage Grotesque
    fontSize: 22px
    fontWeight: '800'
    lineHeight: 26px
    letterSpacing: -0.01em
  price-md:
    fontFamily: Bricolage Grotesque
    fontSize: 18px
    fontWeight: '800'
    lineHeight: 22px
    letterSpacing: 0em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
  body-md-bold:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '600'
    lineHeight: 24px
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  button-text:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 20px
  label-tag:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 2rem
  margin-desktop: 3rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system channels Bandung's lively, communal street-food culture filtered through a contemporary, graphic visual language. The brand persona is confident, approachable, and punchy—built specifically for Gen Z university students and young office workers seeking authentic, fiery comfort food without pretense.

The aesthetic fuses modern fast-casual typography with punchy Indonesian warung cues:
- **Tone:** Energetic, unapologetic, vibrant, yet clean and functional. Avoid corporate stiffness and avoid heritage-luxury nostalgia.
- **Graphic Attitude:** High-contrast color blocks, dynamic type scales, tight visual grouping, and flat, decisive surfaces.
- **Content Philosophy:** Genuine Indonesian phrasing with Bandung warmth. Never use generic placeholder text; prices are strictly formatted (e.g., `Rp22.000`). All photography placeholders use warm grey blocks with the signature chili mark. Regulatory statements use precise phrasing: *"Sertifikat halal sedang dalam proses pengurusan"*.

## Colors

Palet api (merah pekat, putih, oranye-kuning). Token lengkap di `js/tailwind-config.js`.

- **Merah Pekat (`#7A0F14`, `#A3141B`):** tombol utama, footer (`#3A0508`), panel gelap.
- **Putih (`#FFFFFF`)** dengan turunan krem hangat (`#FFF7EE`, `#FFEEDC`, `#FFE3C7`): latar halaman dan section selang-seling.
- **Oranye (`#C2410C`, `#F97316`) dan Kuning (`#FFC21A`):** aksen, badge harga, tombol WhatsApp, dan gradasi api (`linear-gradient(95deg,#8A1015,#C2410C 30%,#F97316 62%,#FFC21A)`) pada bilah pencarian atas dan garis di bawah header.
- **Teks:** `#2B0709` (merah-cokelat sangat gelap), teks sekunder `#6B3A33`.

## Typography

- **Bricolage Grotesque** (200-800) untuk semua teks: judul, isi, tombol, dan harga. Judul memakai bobot 700-800.
- Logo navigasi: "Dapur **SAMBAL** Kala", dengan SAMBAL cetak tebal (900) berwarna merah.

## Layout & Spacing

The design system operates on an 8px modular baseline (scaled down to 4px for tight badge elements and form inputs):

- **Grid Architecture:** 
  - **Mobile (< 768px):** 4 columns with `1rem` (16px) margins and gutters. Single-column stacked cards for optimal tap accessibility.
  - **Tablet (768px – 1024px):** 8 columns with `2rem` (32px) margins and `1rem` (16px) gutters. 2-column food grid.
  - **Desktop (> 1024px):** 12 columns with a maximum inner container of `1200px`, `3rem` (48px) margins, and `1.5rem` (24px) gutters.
- **Section Rhythm:** Alternating content sections transition cleanly between White (`#FFFFFF`) and Warm Grey (`#F1EDE8`), punctuated by dark Terasi Brown (`#24120E`) for midnight-eats highlights and the footer, or Chili Red (`#E02A1B`) for promo banners.

## Elevation & Depth

This design system is deliberately flat, modern, and unpretentious:

- **Base Surfaces:** Flat backgrounds layered with crisp, subtle 1px solid borders in `#F1EDE8` or `#24120E` (at 12% opacity). No resting drop shadows on cards, dialogs, or static banners.
- **Floating Exceptions:** Elevation shadows are strictly reserved for sticky or floating UI elements that hover over moving page content, specifically the Floating WhatsApp Action Button and bottom sticky checkout/ordering trays.
  - *Floating Elevation Token:* `box-shadow: 0 10px 25px -5px rgba(36, 18, 14, 0.18), 0 8px 10px -6px rgba(36, 18, 14, 0.10);`
- **Interactive State Depth:** Press states use an immediate 1px downward translate (`transform: translateY(1px)`) rather than shadow expansions.

## Shapes

Element geometry follows clear functional scale parameters:

- **Buttons:** Fully pill-shaped (`border-radius: 9999px`) to create an immediate, tactile click affordance.
- **Standard Cards:** Standardized to `16px` border-radius (`rounded-2xl`).
- **Media & Hero Wrappers:** Prominent imagery, photography holders, and hero feature banners use an expanded `24px` border-radius (`rounded-3xl`).
- **Form Controls:** Text inputs, select dropdowns, and counter controls feature a tight, structured `10px` border-radius (`rounded-lg`).

## Components

### Buttons
- **Primary Button:** Fixed 52px height, pill radius (`rounded-full`), Chili Red (`#E02A1B`) background, White text, Plus Jakarta Sans SemiBold 16px. Padding: 0 28px.
- **WhatsApp Button:** Fixed 52px height, pill radius, Lime-leaf Green (`#2F6B3A`) background, White text with official WhatsApp chat icon. Elevated with floating shadow when pinned to screen corner.
- **Secondary / Ghost Button:** Fixed 52px height, pill radius, transparent background, 1.5px solid Terasi Dark Brown (`#24120E`), text in `#24120E`.

### Cards (Menu Items)
- Background: `#FFFFFF`. Radius: `16px`. Border: 1px solid `#F1EDE8`.
- No resting box shadows.
- Visual block: Aspect ratio 4:3 image or placeholder (`#F1EDE8` filled with a centered small chili icon in `#E02A1B`).
- Content flow: Left-aligned Bricolage Grotesque menu name, brief description in Plus Jakarta Sans Regular (`#24120E` with 75% opacity), integrated Spice Meter, and bottom row showing the price in Bricolage Grotesque (`RpXX.000`) paired with an add-to-cart pill button.

### Signature Element: Spice Meter
- A horizontal component indicating heat level from Level 0 to Level 5.
- Contains 5 stylized chili icons side by side.
- Active icons are filled solid in Chili Red (`#E02A1B`); inactive icons are filled with Warm Grey (`#F1EDE8`) and outlined with `#24120E` at 20% opacity.
- Displayed next to a text label in Plus Jakarta Sans SemiBold: e.g., "Level 3: Pedas Nampol" or "Level 0: Manis Gurih".

### Badges & Chips
- **Price Badge:** Turmeric Yellow (`#FFC21A`) solid pill, text in `#24120E` Bricolage Grotesque.
- **Dietary / Vegetarian Chip:** Lime-leaf Green (`#2F6B3A`) background at 10% opacity, 1px solid `#2F6B3A`, text `#2F6B3A` Plus Jakarta Sans SemiBold.
- **Category Filter Chips:** 40px height, pill radius. Unselected: `#F1EDE8` background with `#24120E` text. Selected: `#24120E` solid background with `#FFFFFF` text.

### Form Inputs
- 48px height, 10px radius (`rounded-lg`), background `#FFFFFF`, border 1.5px solid `#F1EDE8`.
- Focus state: Border transitions to `#24120E` with no outer glow.
- Placeholder text in Plus Jakarta Sans Regular, Terasi Dark Brown at 40% opacity.

### Image Placeholders
- Where food imagery is pending, use Warm Grey (`#F1EDE8`) blocks featuring a centered geometric chili glyph in `#E02A1B`. No uncurated third-party stock photography.