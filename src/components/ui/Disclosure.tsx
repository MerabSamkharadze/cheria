"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";

/**
 * A disclosure — NOT a modal.
 *
 * Focus must be able to leave by Tab in DOM order, there is no focus trap and
 * no aria-modal, and the page stays scrollable. That is why this is ~70 lines
 * rather than a Radix NavigationMenu: the mega-menu's dim overlay has to sit
 * BELOW the sticky header's z-index so the header stays bright while the page
 * darkens, and anything promoted to the browser's top layer (native popover,
 * ::backdrop) necessarily covers the header too.
 *
 * Shared by the mega-menu and, later, the filter and sort triggers.
 */
export function useDisclosure() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  const close = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, close]);

  /** Tabbing out of the subtree closes it — the no-trap equivalent of a blur. */
  const onBlurCapture = useCallback(
    (e: React.FocusEvent) => {
      if (!rootRef.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
    },
    [],
  );

  return { open, setOpen, close, rootRef, triggerRef, onBlurCapture, panelId: `disclosure-${id}` };
}
