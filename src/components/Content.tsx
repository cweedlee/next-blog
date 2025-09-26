// 위치: src/components/Content.tsx
import React from "react";
import { content } from "@/styles/recipes.css.ts";

// type Props = React.PropsWithChildren<{ as?: keyof .IntrinsicElements }>;

export default function Content({ as: Tag = "main", children }: Props) {
  return <content className={content}>{children}</content>;
}
