"use client";

import katex from "katex";
import { useMemo } from "react";

/**
 * Renders a string that mixes plain text with inline LaTeX delimited by `$...$`.
 * Example: "Solve $x^2 = 49$ for x."
 */
export default function MathText({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => renderMixed(text), [text]);
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function renderMixed(text: string): string {
  const parts = text.split(/(\$[^$]*\$)/g);
  return parts
    .map((part) => {
      if (part.startsWith("$") && part.endsWith("$") && part.length >= 2) {
        const latex = part.slice(1, -1);
        try {
          return katex.renderToString(latex, {
            throwOnError: false,
            displayMode: false,
          });
        } catch {
          return escapeHtml(part);
        }
      }
      return escapeHtml(part);
    })
    .join("");
}
