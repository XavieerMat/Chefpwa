"use client";

// Pequeño bus de eventos para mostrar notificaciones y confirmaciones
// desde cualquier componente sin necesidad de un Provider.

const TOAST_EVENT = "chef-toast";
const CONFIRM_EVENT = "chef-confirm";

/** Muestra una notificación breve. */
export function toast(message, { icon = "✓", image } = {}) {
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, {
      detail: { id: `${Date.now()}-${Math.random()}`, message, icon, image },
    })
  );
}

/** Abre un diálogo de confirmación. Devuelve una promesa con true/false. */
export function confirmDialog(options) {
  return new Promise((resolve) => {
    window.dispatchEvent(new CustomEvent(CONFIRM_EVENT, { detail: { ...options, resolve } }));
  });
}

export const FEEDBACK_EVENTS = { TOAST_EVENT, CONFIRM_EVENT };
