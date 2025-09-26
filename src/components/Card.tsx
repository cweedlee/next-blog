// 위치: src/components/Card.tsx
import React from "react";
import { card } from "@/styles/recipes.css.ts";

export function Card({ children }: React.PropsWithChildren) {
  return <section className={card}>{children}</section>;
}
