"use client";

import { useEffect, useRef, useState } from "react";
import { FEEDBACK_EVENTS } from "@/lib/feedback";

const TOAST_MS = 2800;

export default function Feedback() {
  const [toasts, setToasts] = useState([]);
  const [confirm, setConfirm] = useState(null);
  const cancelRef = useRef(null);

  useEffect(() => {
    const onToast = (e) => {
      const t = e.detail;
      setToasts((list) => [...list.slice(-2), t]);
      setTimeout(() => setToasts((list) => list.filter((x) => x.id !== t.id)), TOAST_MS);
    };
    const onConfirm = (e) => setConfirm(e.detail);
    window.addEventListener(FEEDBACK_EVENTS.TOAST_EVENT, onToast);
    window.addEventListener(FEEDBACK_EVENTS.CONFIRM_EVENT, onConfirm);
    return () => {
      window.removeEventListener(FEEDBACK_EVENTS.TOAST_EVENT, onToast);
      window.removeEventListener(FEEDBACK_EVENTS.CONFIRM_EVENT, onConfirm);
    };
  }, []);

  // Escape cierra el diálogo; el foco va a "Cancelar" (la opción segura)
  useEffect(() => {
    if (!confirm) return;
    cancelRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && close(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function close(result) {
    confirm?.resolve(result);
    setConfirm(null);
  }

  return (
    <>
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-50 sm:bottom-6 flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className="toast-in brut pointer-events-auto flex w-full max-w-sm items-center gap-3 bg-brand px-4 py-3 text-on-brand"
          >
            {t.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={t.image} alt="" className="h-10 w-10 shrink-0 border-2 border-black object-cover" />
            ) : null}
            <span className="grid h-6 w-6 shrink-0 place-items-center bg-black text-xs text-white">
              {t.icon}
            </span>
            <p className="text-sm font-bold">{t.message}</p>
          </div>
        ))}
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={() => close(false)}>
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            aria-describedby="confirm-message"
            onClick={(e) => e.stopPropagation()}
            className="dialog-in brut w-full max-w-sm bg-surface p-6 text-center"
          >
            {confirm.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={confirm.image} alt="" className="mx-auto mb-4 h-20 w-20 -rotate-3 border-2 border-line object-cover" />
            )}
            <h2 id="confirm-title" className="font-display text-3xl text-ink">
              {confirm.title}
            </h2>
            {confirm.message && (
              <p id="confirm-message" className="mt-2 text-sm text-muted">
                {confirm.message}
              </p>
            )}
            <div className="mt-6 flex gap-3">
              <button
                ref={cancelRef}
                type="button"
                onClick={() => close(false)}
                className="brut-sm brut-hover flex-1 bg-surface px-4 py-2.5 text-sm font-bold uppercase text-ink"
              >
                {confirm.cancelLabel ?? "Cancelar"}
              </button>
              <button
                type="button"
                onClick={() => close(true)}
                className="brut-sm brut-hover flex-1 bg-accent px-4 py-2.5 text-sm font-bold uppercase text-white"
              >
                {confirm.confirmLabel ?? "Aceptar"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
