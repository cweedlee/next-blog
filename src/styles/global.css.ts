// 위치: src/styles/global.css.ts
import { globalStyle } from "@vanilla-extract/css";
import { vars } from "./tokens.css.ts";

// CSS Reset(간단)
globalStyle("*,*::before,*::after", { boxSizing: "border-box" });
globalStyle("html,body,#__next", { height: "100%" });
globalStyle("body", {
  margin: 0,
  background: vars.color.bg,
  color: vars.color.fg,
  fontFamily: vars.font.body,
  fontSize: vars.font.size.md,
  lineHeight: vars.font.line.normal,
});

// 브루탈리즘 핵심: 굵은 보더, 단색, 원형 대신 각진, 그림자 최소
globalStyle("a", {
  color: vars.color.link,
  textDecoration: "underline",
  textUnderlineOffset: "2px",
});
globalStyle("img", { display: "block", maxWidth: "100%" });

// 헤딩 스케일(타이포 일관)
globalStyle("h1", {
  fontFamily: vars.font.mono,
  fontWeight: vars.font.weight.black,
  fontSize: vars.font.size["2xl"],
  lineHeight: vars.font.line.tight,
  letterSpacing: vars.font.letter.tight,
  borderBottom: `${vars.border.width.thick} solid ${vars.color.fg}`,
  paddingBottom: vars.space[2],
  margin: "0 0 24px",
});
globalStyle("h2", {
  fontFamily: vars.font.mono,
  fontWeight: vars.font.weight.bold,
  fontSize: vars.font.size.xl,
  lineHeight: vars.font.line.tight,
  margin: "32px 0 12px",
});
globalStyle("p", { margin: "0 0 12px" });
