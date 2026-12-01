// Konfigurasi Tailwind (warna, font, spacing) — dari Google Stitch.
// PALET API: merah pekat/gelap (#7A0F14, #A3141B), putih (#FFFFFF), oranye dominan (#C2410C, #F97316) dan kuning (#FFC21A) sebagai gradasi api.
// FONT: Bricolage Grotesque untuk semua teks.
// Harus dimuat SETELAH tailwind CDN dan SEBELUM css/style.css.
tailwind.config = {
  "darkMode": "class",
  "theme": {
    "extend": {
      "colors": {
        "surface-container-highest": "#FFD6AA",
        "on-error": "#FFFFFF",
        "primary-container": "#A3141B",
        "tertiary-fixed-dim": "#FFC21A",
        "tertiary-container": "#F59E0B",
        "primary": "#7A0F14",
        "on-secondary": "#FFFFFF",
        "on-surface-variant": "#6B3A33",
        "surface": "#FFFFFF",
        "outline": "#A8776B",
        "on-primary-fixed-variant": "#7A0F14",
        "on-primary-container": "#FFFFFF",
        "on-secondary-container": "#2B0709",
        "on-tertiary-fixed-variant": "#7A2E0A",
        "on-primary": "#FFFFFF",
        "secondary-container": "#FFD6AA",
        "on-background": "#2B0709",
        "on-surface": "#2B0709",
        "background": "#FFFFFF",
        "on-tertiary-fixed": "#2B0709",
        "on-primary-fixed": "#2B0709",
        "error": "#D92D20",
        "surface-bright": "#FFFFFF",
        "surface-dim": "#F4D3B5",
        "primary-fixed-dim": "#FFB36B",
        "surface-variant": "#FFE3C7",
        "on-secondary-fixed": "#2B0709",
        "surface-container-low": "#FFF7EE",
        "tertiary": "#B45309",
        "primary-fixed": "#FFE3C7",
        "on-tertiary-container": "#2B0709",
        "secondary-fixed": "#FFE3C7",
        "inverse-surface": "#3A0508",
        "surface-container": "#FFEEDC",
        "secondary-fixed-dim": "#FFB36B",
        "surface-container-high": "#FFE3C7",
        "outline-variant": "#F0CDB8",
        "surface-tint": "#A3141B",
        "secondary": "#C2410C",
        "inverse-on-surface": "#FFF1E3",
        "on-secondary-fixed-variant": "#9A3412",
        "tertiary-fixed": "#FFD04D",
        "surface-container-lowest": "#FFFFFF",
        "inverse-primary": "#FFB36B",
        "on-tertiary": "#FFFFFF",
        "on-error-container": "#7A0F14",
        "error-container": "#FFE3C7"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "margin": "1rem",
        "gutter": "1rem",
        "space-sm": "0.5rem",
        "margin-tablet": "2rem",
        "space-xl": "2.5rem",
        "space-md": "1rem",
        "margin-desktop": "3rem",
        "space-xs": "0.25rem",
        "gutter-desktop": "1.5rem",
        "space-lg": "1.5rem"
      },
      "fontFamily": {
        "price-md": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "body-md-bold": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "headline-md": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "headline-sm": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "headline-lg": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "display-hero": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "body-md": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "label-tag": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "body-sm": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "display-hero-mobile": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "body-lg": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "price-lg": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ],
        "button-text": [
          "Bricolage Grotesque", "system-ui", "sans-serif"
        ]
      },
      "fontSize": {
        "price-md": [
          "18px",
          {
            "lineHeight": "22px",
            "letterSpacing": "0em",
            "fontWeight": "700"
          }
        ],
        "body-md-bold": [
          "15px",
          {
            "lineHeight": "24px",
            "fontWeight": "600"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "30px",
            "letterSpacing": "-0.01em",
            "fontWeight": "700"
          }
        ],
        "headline-sm": [
          "20px",
          {
            "lineHeight": "26px",
            "letterSpacing": "0em",
            "fontWeight": "700"
          }
        ],
        "headline-lg": [
          "32px",
          {
            "lineHeight": "38px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "display-hero": [
          "56px",
          {
            "lineHeight": "60px",
            "letterSpacing": "-0.03em",
            "fontWeight": "700"
          }
        ],
        "body-md": [
          "15px",
          {
            "lineHeight": "24px",
            "fontWeight": "400"
          }
        ],
        "label-tag": [
          "12px",
          {
            "lineHeight": "16px",
            "fontWeight": "600"
          }
        ],
        "body-sm": [
          "13px",
          {
            "lineHeight": "20px",
            "fontWeight": "400"
          }
        ],
        "display-hero-mobile": [
          "36px",
          {
            "lineHeight": "40px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ],
        "body-lg": [
          "18px",
          {
            "lineHeight": "28px",
            "fontWeight": "400"
          }
        ],
        "price-lg": [
          "22px",
          {
            "lineHeight": "26px",
            "letterSpacing": "-0.01em",
            "fontWeight": "700"
          }
        ],
        "button-text": [
          "16px",
          {
            "lineHeight": "20px",
            "fontWeight": "600"
          }
        ]
      }
    }
  }
};
