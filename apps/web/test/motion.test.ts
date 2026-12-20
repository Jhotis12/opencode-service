import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { button, buttonPrimary } from "../src/ui.ts";

const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");

describe("motion standards", () => {
  it("keeps press feedback on shared buttons", () => {
    expect(button).toContain("active:scale-[0.97]");
    expect(buttonPrimary).toContain("active:scale-[0.97]");
  });

  it("removes press transforms and scale under reduced motion", () => {
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    expect(css).toContain("button:active");
    expect(css).toContain("transform: none !important");
    expect(css).toContain("scale: 1 !important");
    expect(css).toContain("--motion-ease-out");
  });

  it("animates drawers with the translate property Tailwind emits", () => {
    expect(css).toMatch(/\.chat-drawer\s*\{\s*transition:\s*translate/);
    expect(css).toMatch(/\.nav-drawer\s*\{[^}]*transition:\s*translate/);
  });

  it("uses the 140 ms strong ease-out as the default transition", () => {
    expect(css).toContain("--default-transition-duration: 140ms");
    expect(css).toContain("--default-transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1)");
  });
});
