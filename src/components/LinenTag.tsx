import { CSSProperties, ReactNode } from "react";
import { Code } from "@/lib/content";
import { cn } from "@/lib/utils";

// Full class names so Tailwind keeps them.
const FILL: Record<Code, string> = {
  red: "tag-red",
  yellow: "tag-yellow",
  white: "tag-white",
  green: "tag-green",
};

type LinenTagProps = {
  code: Code;
  children: ReactNode;
  width?: string;
  className?: string;
  style?: CSSProperties;
};

/** A punched linen-bag tag in one of the four code colours. */
const LinenTag = ({ code, children, width, className, style }: LinenTagProps) => (
  <span
    className={cn("tag", FILL[code], className)}
    style={{ ...(width ? ({ "--tag-w": width } as CSSProperties) : {}), ...style }}
  >
    {children}
  </span>
);

export default LinenTag;
