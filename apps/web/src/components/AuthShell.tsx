import type { ReactNode } from "react";
import { BrandMark } from "./Brand.tsx";

function AgentGraphSketch() {
  return (
    <svg
      viewBox="0 0 460 190"
      className="relative h-auto w-full"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M98 96h84M266 96h92M182 96c28 0 28-48 56-48h28M182 96c28 0 28 48 56 48h28"
        stroke="var(--color-line-strong)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <path d="M98 96h84" stroke="var(--color-accent)" strokeWidth="1.4" />
      <rect x="20" y="66" width="78" height="60" rx="8" fill="var(--color-panel)" stroke="var(--color-line-strong)" />
      <rect x="28" y="76" width="9" height="9" rx="2" fill="var(--color-node-input)" />
      <text x="44" y="84" fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="8">
        entrada
      </text>
      <rect x="32" y="94" width="44" height="5" rx="2.5" fill="var(--color-line)" />
      <rect x="32" y="104" width="28" height="5" rx="2.5" fill="var(--color-line)" />
      <rect x="182" y="48" width="96" height="48" rx="8" fill="var(--color-panel-2)" stroke="var(--color-accent)" />
      <rect x="190" y="58" width="9" height="9" rx="2" fill="var(--color-node-ai)" />
      <text x="206" y="66" fill="var(--color-slate-200)" fontFamily="var(--font-mono)" fontSize="8">
        agente
      </text>
      <rect x="194" y="76" width="56" height="5" rx="2.5" fill="var(--color-line-strong)" />
      <rect x="182" y="114" width="96" height="48" rx="8" fill="var(--color-panel)" stroke="var(--color-line)" />
      <rect x="190" y="124" width="9" height="9" rx="2" fill="var(--color-node-logic)" />
      <text x="206" y="132" fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="8">
        decisión
      </text>
      <rect x="194" y="142" width="44" height="5" rx="2.5" fill="var(--color-line)" />
      <rect x="358" y="66" width="82" height="60" rx="8" fill="var(--color-panel)" stroke="var(--color-line-strong)" />
      <rect x="366" y="76" width="9" height="9" rx="2" fill="var(--color-node-action)" />
      <text x="382" y="84" fill="var(--color-muted)" fontFamily="var(--font-mono)" fontSize="8">
        salida
      </text>
      <rect x="370" y="94" width="38" height="5" rx="2.5" fill="var(--color-line)" />
      <rect x="370" y="104" width="52" height="5" rx="2.5" fill="var(--color-line)" />
      <circle cx="98" cy="96" r="3" fill="var(--color-accent)" />
      <circle cx="266" cy="96" r="3" fill="var(--color-accent)" />
    </svg>
  );
}

/**
 * Shared identity frame for the two unauthenticated routes. On wide viewports the
 * brand panel carries the visual language; the form stays the only focusable
 * surface on narrow screens.
 */
export function AuthShell({ children }: { readonly children: ReactNode }) {
  return (
    <main className="flex min-h-dvh flex-col overflow-y-auto p-4 sm:p-6">
      <div className="m-auto grid w-full max-w-[1040px] overflow-hidden rounded-2xl border border-line-strong bg-panel shadow-[0_28px_90px_rgba(0,0,0,0.42)] lg:grid-cols-[minmax(0,1fr)_440px]">
        <aside className="auth-visual relative hidden flex-col justify-between gap-10 border-r border-line p-10 lg:flex">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.08em] text-slate-300">
            <BrandMark size={30} />
            <span>Agentic Platform</span>
          </div>
          <div className="relative flex max-w-md flex-col gap-4">
            <span className="font-mono text-[11px] tracking-[0.08em] text-accent">
              Automatizaciones agénticas
            </span>
            <p className="text-[38px] font-semibold leading-[1.04] tracking-[-0.04em] text-slate-100">
              Flujos, agentes y datos en un mismo plano.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              Diseña el recorrido, conecta tus integraciones y sigue cada ejecución sobre OpenCode con
              secretos que nunca salen del servidor.
            </p>
          </div>
          <AgentGraphSketch />
          <p className="relative font-mono text-[11px] text-faint">
            OpenCode runtime · nodos · agentes · secretos
          </p>
        </aside>

        <section className="flex min-w-0 flex-col gap-5 bg-panel p-6 sm:p-8">
          <div className="flex items-center gap-3 border-b border-line pb-4 lg:hidden">
            <BrandMark size={24} />
            <span className="font-mono text-[11px] tracking-[0.04em] text-slate-300">Agentic Platform</span>
          </div>
          {children}
        </section>
      </div>
    </main>
  );
}
