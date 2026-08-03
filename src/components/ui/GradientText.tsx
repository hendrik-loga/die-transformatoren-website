import clsx from "clsx";
import type { ElementType, ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}

export function GradientText({ children, as: Tag = "span", className }: GradientTextProps) {
  return <Tag className={clsx("text-gradient-portal", className)}>{children}</Tag>;
}
