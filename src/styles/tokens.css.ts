// 위치: src/styles/tokens.css.ts
// 디자인 토큰 설계
import { createGlobalTheme } from "@vanilla-extract/css";

export const vars = createGlobalTheme(":root", {
  color: {
    bg: "#ffffff",
    fg: "#0a0a0a",
    muted: "#6b7280",
    accent: "#111111", // 진한 블랙 사용
    link: "#0a58ff",
    warn: "#ff0040",
  },
  border: {
    width: { thin: "2px", thick: "4px" },
    radius: { none: "0", sm: "2px", md: "4px" },
  },
  font: {
    body: `'Inter', 'Pretendard', system-ui, -apple-system, sans-serif`,
    mono: `'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace`,
    size: {
      xs: "12px",
      sm: "14px",
      md: "16px",
      lg: "20px",
      xl: "24px",
      "2xl": "32px",
    },
    line: { tight: "1.1", normal: "1.4", loose: "1.7" },
    weight: { reg: "400", med: "500", bold: "700", black: "900" },
    letter: { tight: "-0.01em", normal: "0", wide: "0.02em" },
  },
  space: {
    0: "0",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    6: "24px",
    8: "32px",
    12: "48px",
  },
  shadow: {
    none: "none",
  },
});
