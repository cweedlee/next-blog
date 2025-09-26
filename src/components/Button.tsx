// 위치: src/components/Button.tsx
import React from "react";
import { button } from "@/styles/recipes.css.ts";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;
export function Button(props: Props) {
  return <button {...props} className={button} />;
}
