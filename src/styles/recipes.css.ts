// 위치: src/styles/recipes.css.ts
import { style } from "@vanilla-extract/css";
import { vars } from "./tokens.css.ts";

export const content = style({
  maxWidth: "1000px",
  margin: "0 auto",
  padding: "32px 16px",
});

export const card = style({
  border: `${vars.border.width.thick} solid ${vars.color.fg}`,
  borderRadius: vars.border.radius.none,
  padding: "16px",
  background: vars.color.bg,
});

export const button = style({
  border: `${vars.border.width.thick} solid ${vars.color.fg}`,
  background: vars.color.bg,
  color: vars.color.fg,
  fontFamily: vars.font.mono,
  fontWeight: vars.font.weight.bold,
  fontSize: vars.font.size.sm,
  padding: "10px 14px",
  cursor: "pointer",
  selectors: {
    "&:hover": { background: vars.color.fg, color: vars.color.bg },
    "&:active": { transform: "translateY(1px)" },
  },
});
