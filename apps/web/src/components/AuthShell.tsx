import type { ReactNode } from "react";
import { BrandMark } from "./Brand.tsx";

/**
 * iOS-style centered auth card over the wallpaper. The form keeps the semantic
 * heading/labels; the app icon and descriptor provide the identity around it.
 */
export function AuthShell({ children }: { readonly children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col overflow-y-auto p-4 sm:p-6">
      <div className="m-auto flex w-full max-w-[430px] flex-col gap-5">
        <div className="flex flex-col items-center gap-3 pt-2 text-center">
          <div className="glass-card grid h-20 w-20 place-items-center rounded-[24px] shadow-lg">
            <BrandMark size={46} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-ios font-semibold tracking-[-0.01em] text-muted">
              Automatizaciones agénticas
            </span>
            <span className="text-xs text-faint">OpenCode · flujos · agentes · secretos</span>
          </div>
        </div>

        <section className="glass-card flex min-w-0 flex-col gap-5 rounded-[30px] p-6 sm:p-7">
          {children}
        </section>
      </div>
    </main>
  );
}
