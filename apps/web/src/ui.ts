import { type NotifyOptions, notifyError, notifyInfo, notifySuccess, notifyWarning } from "./components/Toast.tsx";

export { toasterProps, toastVars } from "./components/Toast.tsx";
export type { NotifyOptions };

export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export const card =
  "panel-frame flex flex-col gap-3 rounded-xl border border-line bg-panel/95 p-5 shadow-[0_1px_0_rgba(255,255,255,0.03)]";

const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 font-mono text-xs font-semibold tracking-[0.02em] transition active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45";

export const button = `${buttonBase} border border-line bg-panel-2 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] hover:border-line-strong hover:bg-well hover:text-slate-100`;

export const buttonPrimary = `${buttonBase} border border-transparent bg-accent text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.24)] hover:bg-accent-strong`;

export const buttonGhost = `${buttonBase} border border-transparent bg-transparent px-3 text-slate-300 hover:border-line hover:bg-panel-2 hover:text-slate-100`;

export const buttonDanger = `${buttonBase} border border-transparent bg-transparent px-3 text-danger hover:border-danger/40 hover:bg-danger/10`;

export const buttonDangerSolid = `${buttonBase} border border-transparent bg-danger text-ink hover:bg-danger/85`;

export const input =
  "w-full rounded-md border border-line bg-well px-3 py-2 text-sm text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] transition-colors placeholder:text-slate-500 hover:border-line-strong focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-45";

export const label = "flex flex-col gap-1.5 font-mono text-[11px] leading-4 tracking-[0.02em] text-muted";

export const badge =
  "inline-flex w-fit items-center gap-1.5 rounded-md border border-line bg-well/60 px-2 py-0.5 font-mono text-micro text-muted";

export const pageTitle = "page-title text-2xl font-semibold tracking-[-0.03em] text-slate-100";
export const sectionTitle = "text-base font-semibold tracking-[-0.015em] text-slate-100";
export const muted = "text-sm text-muted";
export const smallMuted = "text-xs text-muted";

export const pageHeader = "flex flex-col gap-3";
export const pageHeaderRow = "flex flex-wrap items-end justify-between gap-4";
export const pageHeaderContent = "flex min-w-0 flex-col gap-1";
export const pageHeaderActions = "flex flex-wrap items-center gap-2";

export const emptyState =
  "panel-frame flex flex-col items-center gap-3 rounded-xl border border-dashed border-line-strong bg-panel/70 px-6 py-12 text-center";
export const emptyStateIcon = "text-accent [&>svg]:h-8 [&>svg]:w-8";

export const field = "flex flex-col gap-1.5";
export const fieldLabel = "font-mono text-[11px] font-medium leading-4 tracking-[0.03em] text-slate-300";
export const fieldError = "font-mono text-[11px] leading-4 text-danger";

export const tabList = "flex w-full gap-0 overflow-x-auto border-b border-line";
export const tab = `inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap border-b-2 border-transparent px-3 py-2 font-mono text-[11px] font-medium tracking-[0.02em] text-muted transition-colors hover:border-line-strong hover:text-slate-200 disabled:cursor-not-allowed disabled:opacity-45 ${focusRing}`;
export const tabActive = "border-accent text-slate-100";

export const skeleton = "shrink-0 animate-pulse bg-panel-2 motion-reduce:animate-none";

export const menuSurface = "menu-surface";

export const menuItem =
  "rounded-md px-3 py-2 text-left text-sm text-slate-200 transition-colors hover:bg-panel-2 focus:bg-panel-2 focus:text-slate-100";

export const menuItemDanger =
  "rounded-md px-3 py-2 text-left text-sm text-danger transition-colors hover:bg-danger/10 focus:bg-danger/10 focus:text-danger";

export type StatusTone = "success" | "warning" | "danger" | "info" | "neutral";

export type Notify = {
  readonly success: (message: string, options?: NotifyOptions) => void;
  readonly error: (message: string, options?: NotifyOptions) => void;
  readonly info: (message: string, options?: NotifyOptions) => void;
  readonly warning: (message: string, options?: NotifyOptions) => void;
};

/** The shared call shape, on top of the one host's helpers in `components/Toast.tsx`. */
export const notify: Notify = {
  success: notifySuccess,
  error: notifyError,
  info: notifyInfo,
  warning: notifyWarning,
};

const STATUS_LABELS: Record<string, { label: string; tone: StatusTone }> = {
  queued: { label: "En cola", tone: "neutral" },
  pending: { label: "Pendiente", tone: "warning" },
  delivered: { label: "Entregado", tone: "success" },
  running: { label: "En ejecución", tone: "info" },
  paused: { label: "Pausado", tone: "warning" },
  succeeded: { label: "Completado", tone: "success" },
  failed: { label: "Fallido", tone: "danger" },
  timed_out: { label: "Tiempo agotado", tone: "danger" },
  cancelled: { label: "Cancelado", tone: "neutral" },
  skipped: { label: "Omitido", tone: "neutral" },
  ok: { label: "Operativo", tone: "success" },
  degraded: { label: "Degradado", tone: "warning" },
  down: { label: "Caído", tone: "danger" },
  connecting: { label: "Conectando", tone: "info" },
  connected: { label: "Conectado", tone: "success" },
  disconnected: { label: "Desconectado", tone: "neutral" },
  needs_config: { label: "Falta configurar", tone: "warning" },
  qr_pending: { label: "QR pendiente", tone: "warning" },
  error: { label: "Error", tone: "danger" },
  active: { label: "Activo", tone: "success" },
};

const STATUS_TONE_CLASS: Record<StatusTone, string> = {
  success: "border-ok/40 text-ok",
  warning: "border-warn/40 text-warn",
  danger: "border-danger/40 text-danger",
  info: "border-accent/40 text-accent",
  neutral: "",
};

export function statusLabel(status: string): string {
  return STATUS_LABELS[status]?.label ?? status;
}

export function statusTone(status: string): StatusTone {
  return STATUS_LABELS[status]?.tone ?? "neutral";
}


export function agentModeLabel(mode: string): string {
  if (mode === "primary") return "Principal";
  if (mode === "all") return "Principal y sub-agente";
  return "Sub-agente";
}

/** Known failure patterns that deserve copy more specific than the call site's fallback. */
const FRIENDLY_ERROR_PATTERNS: ReadonlyArray<readonly [RegExp, string]> = [
  [/invalid username or password/i, "Usuario o contraseña incorrectos."],
  [/already exists/i, "Ya existe un recurso con ese identificador."],
  [/failed to fetch|network|load failed/i, "No se pudo conectar con el servidor. Revisa la conexión y vuelve a intentarlo."],
  [/unauthorized|session/i, "Tu sesión expiró. Vuelve a iniciar sesión."],
  [/timeout|timed out/i, "La operación tardó demasiado. Vuelve a intentarlo."],
];

const GENERIC_ERROR_COPY = "La operación no se pudo completar.";

/** The text an unknown rejection carries, when it carries one at all. */
function rejectionMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return typeof error === "string" ? error : "";
}

/**
 * The machine-readable code of an `ApiClientError` (read structurally so a test that mocks
 * `api.ts` never has to export the class) or of a chat turn error event.
 */
function rejectionCode(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) return undefined;
  const code = (error as { code?: unknown }).code;
  return typeof code === "string" && code.length > 0 ? code : undefined;
}

/**
 * User-facing copy for a failed request: the mapped Spanish sentence, or the call site's own
 * Spanish fallback. The rejection's raw `message` is never returned - the server owns it in
 * English and internals leak through it. When the rejection carries a code, the code travels
 * with the copy (plain text, so it can be selected and pasted into a report).
 */
export function friendlyError(error: unknown, fallback: string): string {
  const message = rejectionMessage(error);
  for (const [pattern, copy] of FRIENDLY_ERROR_PATTERNS) {
    if (pattern.test(message)) return copy;
  }
  const base = fallback.trim() || GENERIC_ERROR_COPY;
  const code = rejectionCode(error);
  return code ? `${base} (código: ${code})` : base;
}

export function statusBadge(status: string): string {
  return `${badge} ${STATUS_TONE_CLASS[statusTone(status)]}`.trim();
}

export const modalBackdrop =
  "modal-backdrop fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-4";

export const modalPanel =
  "modal-surface panel-frame flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl border border-line-strong bg-panel pb-[env(safe-area-inset-bottom)] shadow-2xl sm:rounded-2xl";
