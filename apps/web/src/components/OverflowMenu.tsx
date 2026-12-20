import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { buttonGhost, focusRing, menuItem, menuItemDanger, menuSurface } from "../ui.ts";

export type OverflowMenuItem = {
  readonly id: string;
  readonly label: string;
  readonly danger?: boolean;
  onSelect(): void;
};

const ITEM_CLASS = `${menuItem} ${focusRing}`;
const ITEM_DANGER_CLASS = `${menuItemDanger} ${focusRing}`;
const PANEL_CLASS = `${menuSurface} absolute right-0 top-full z-50 mt-2 flex min-w-[210px] flex-col gap-1 p-1.5 shadow-2xl`;

export function OverflowMenu({
  label,
  items,
  className = "",
  triggerClassName = "",
}: {
  readonly label: string;
  readonly items: readonly OverflowMenuItem[];
  /** Extra classes for the positioning wrapper. A caller that needs the panel anchored
   * to a positioned ancestor rather than the trigger (the project top bar at phone
   * widths) passes `static` for that breakpoint and keeps the ancestor `relative`. */
  readonly className?: string;
  /** Extra classes for the trigger, for chrome that differs between callers. */
  readonly triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function menuItems() {
    return Array.from(rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
  }

  function focusItem(index: "first" | "last") {
    requestAnimationFrame(() => {
      const nodes = menuItems();
      const target = index === "first" ? nodes[0] : nodes[nodes.length - 1];
      target?.focus();
    });
  }

  function onMenuKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const nodes = menuItems();
    if (nodes.length === 0) return;
    const current = nodes.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const delta = event.key === "ArrowDown" ? 1 : -1;
      nodes[(current + delta + nodes.length) % nodes.length]?.focus();
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      (event.key === "Home" ? nodes[0] : nodes[nodes.length - 1])?.focus();
    }
  }

  return (
    <div ref={rootRef} className={`relative ${className}`.trim()}>
      <button
        ref={triggerRef}
        type="button"
        className={`${buttonGhost} !px-2 ${triggerClassName}`.trim()}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        title={label}
        onClick={() => setOpen((current) => !current)}
        onKeyDown={(event) => {
          if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
          event.preventDefault();
          if (!open) setOpen(true);
          focusItem(event.key === "ArrowDown" ? "first" : "last");
        }}
      >
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="5" cy="12" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="19" cy="12" r="1.8" />
        </svg>
      </button>
      {open && (
        <div role="menu" aria-label={label} className={PANEL_CLASS} onKeyDown={onMenuKeyDown}>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              className={item.danger ? ITEM_DANGER_CLASS : ITEM_CLASS}
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
                item.onSelect();
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
