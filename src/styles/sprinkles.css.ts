// 위치: src/styles/sprinkles.css.ts
import { defineProperties, createSprinkles } from "@vanilla-extract/sprinkles";
import { vars } from "./tokens.css.ts";

const layout = defineProperties({
  properties: {
    display: ["block", "inline", "flex", "grid"],
    gap: vars.space,
    padding: vars.space,
    margin: vars.space,
    alignItems: ["start", "center", "end"],
    justifyContent: ["start", "center", "end", "space-between"],
    gridTemplateColumns: [
      "1fr",
      "repeat(2,1fr)",
      "repeat(3,1fr)",
      "repeat(4,1fr)",
    ],
    borderWidth: [vars.border.width.thin, vars.border.width.thick, "0"],
    borderRadius: [
      vars.border.radius.none,
      vars.border.radius.sm,
      vars.border.radius.md,
    ],
    borderColor: [vars.color.fg, vars.color.accent, vars.color.muted],
  },
});

export const sprinkles = createSprinkles(layout);
export type Sprinkles = Parameters<typeof sprinkles>[0];
