"use client";

import { useFavorites } from "@/lib/favorites";
import { confirmDialog, toast } from "@/lib/feedback";

export default function FavoriteButton({ meal, variant = "icon" }) {
  const { isFavorite, add, remove } = useFavorites();
  const active = isFavorite(meal.id);

  const onClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!active) {
      add(meal);
      toast(`«${meal.name}» añadido a favoritos`, { icon: "♥", image: meal.thumb });
      return;
    }

    const ok = await confirmDialog({
      title: "¿Quitar de favoritos?",
      message: `«${meal.name}» dejará de estar en tu recetario.`,
      image: meal.thumb,
      confirmLabel: "Quitar",
    });
    if (ok) {
      remove(meal.id);
      toast(`«${meal.name}» eliminado de favoritos`, { icon: "✕", image: meal.thumb });
    }
  };

  const heart = (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.8 4.5c2.1 0 3.6 1.2 4.4 2.5.8-1.3 2.3-2.5 4.4-2.5 3.8 0 5.9 3.9 4.4 7.2C19.5 16.4 12 21 12 21z"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="miter"
      />
    </svg>
  );

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={`brut-sm brut-hover inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold uppercase tracking-wide ${
          active ? "bg-accent text-white" : "bg-surface text-ink"
        }`}
      >
        {heart}
        {active ? "En favoritos" : "Guardar en favoritos"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? "Quitar de favoritos" : "Añadir a favoritos"}
      className={`brut-sm grid h-10 w-10 place-items-center transition hover:scale-110 ${
        active ? "bg-accent text-white" : "bg-surface text-ink"
      }`}
    >
      {heart}
    </button>
  );
}
