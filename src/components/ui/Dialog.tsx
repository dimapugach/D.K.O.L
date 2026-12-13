"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Accessible modal built on the native <dialog> element:
 * focus is trapped, Esc closes it and focus returns to the trigger.
 */
export function Dialog({
  open,
  onClose,
  labelledBy,
  closeLabel,
  children,
  className,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  closeLabel: string;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      document.documentElement.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onClose={() => {
        document.documentElement.style.overflow = "";
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={cn(
        "m-auto max-h-[92dvh] w-[min(100%-1.5rem,64rem)] overflow-hidden rounded-3xl border border-white/10 bg-ink-800 p-0 text-white shadow-2xl backdrop:bg-transparent",
        className,
      )}
    >
      {open && (
        <div className="relative max-h-[92dvh] overflow-y-auto overscroll-contain">
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute end-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
