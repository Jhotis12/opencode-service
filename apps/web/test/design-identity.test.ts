import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");
const main = readFileSync(resolve(process.cwd(), "src/main.tsx"), "utf8");
const ui = readFileSync(resolve(process.cwd(), "src/ui.ts"), "utf8");

describe("iOS-style visual identity and custom controls", () => {
  it("uses the Apple system stack with Inter/JetBrains fallbacks", () => {
    expect(main).toContain("@fontsource-variable/inter/index.css");
    expect(main).toContain("@fontsource-variable/jetbrains-mono/index.css");
    expect(main).not.toContain("@fontsource-variable/space-grotesk");
    expect(css).toContain("-apple-system");
    expect(css).toContain('"SF Pro Display"');
    expect(css).toContain('"Inter Variable"');
    expect(css).toContain('"JetBrains Mono Variable"');
  });

  it("uses the iOS light palette with an automatic dark override", () => {
    expect(css).toContain("--color-ink: #f2f2f7");
    expect(css).toContain("--color-panel: #ffffff");
    expect(css).toContain("--color-accent: #0066cc");
    expect(css).toContain("--color-slate-100: #1c1c1e");
    expect(css).toContain("@media (prefers-color-scheme: dark)");
    expect(css).toContain("--color-ink: #000000");
    expect(css).toContain("--color-accent: #0a84ff");
  });

  it("defines Liquid Glass materials with a no-backdrop-filter fallback", () => {
    expect(css).toContain(".glass-card");
    expect(css).toContain(".glass-bar");
    expect(css).toContain(".glass-panel");
    expect(css).toContain(".menu-surface");
    expect(css).toContain("backdrop-filter: blur(24px) saturate(180%)");
    expect(css).toContain("@supports not ((backdrop-filter: blur(1px))");
    expect(css).toContain("radial-gradient(720px 560px");
  });

  it("styles native checkboxes, radios, file and number inputs instead of leaving defaults", () => {
    expect(css).toContain('input[type="checkbox"]::before');
    expect(css).toContain('input[type="radio"]::before');
    expect(css).toContain('input[type="file"]::file-selector-button');
    expect(css).toContain('input[type="number"]');
    expect(css).toContain("accent-color: var(--color-accent)");
    expect(css).toContain("::selection");
    expect(css).toContain("scrollbar-color");
    expect(css).toContain(":user-invalid");
  });

  it("adds iOS sheet grabber and translucent toast styling", () => {
    expect(css).toContain(".modal-surface::after");
    expect(css).toContain("[data-sonner-toast]");
    expect(ui).toContain("rounded-t-[28px]");
    expect(css).toContain("backdrop-filter: blur(26px) saturate(180%)");
  });
});
