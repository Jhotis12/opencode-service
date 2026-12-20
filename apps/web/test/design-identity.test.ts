import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");
const main = readFileSync(resolve(process.cwd(), "src/main.tsx"), "utf8");

describe("visual identity and custom controls", () => {
  it("loads Space Grotesk for the interface and JetBrains Mono for machine labels", () => {
    expect(main).toContain("@fontsource-variable/space-grotesk/index.css");
    expect(main).toContain("@fontsource-variable/jetbrains-mono/index.css");
    expect(main).not.toContain("@fontsource-variable/inter");
    expect(css).toContain('--font-sans: "Space Grotesk Variable"');
    expect(css).toContain('--font-mono: "JetBrains Mono Variable"');
  });

  it("uses the copper signal palette and warm neutral scale", () => {
    expect(css).toContain("--color-ink: #080c11");
    expect(css).toContain("--color-panel: #0f151d");
    expect(css).toContain("--color-accent: #ff8a4c");
    expect(css).toContain("--color-slate-100: #f2efe6");
    expect(css).toContain("--color-slate-200: #e3ded2");
  });

  it("defines the blueprint grid and identity motifs", () => {
    expect(css).toContain("background-size:\n      32px 32px");
    expect(css).toContain(".panel-frame::before");
    expect(css).toContain(".page-title::before");
    expect(css).toContain(".menu-surface");
    expect(css).toContain(".nav-item-active");
    expect(css).toContain(".auth-visual");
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
});
