"use client";

import Link from "next/link";
import MealCard from "./MealCard";
import { useFavorites } from "@/lib/favorites";

export default function FavoritesList() {
  const { favorites } = useFavorites();

  if (!favorites.length) {
    return (
      <div className="brut bg-surface p-10 text-center">
        <p className="font-display text-6xl text-accent">♡</p>
        <p className="mt-3 text-muted">
          Aún no tienes favoritos. Toca el corazón de cualquier receta para guardarla aquí.
        </p>
        <Link href="/" className="brut-sm brut-hover mt-6 inline-block bg-brand px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-on-brand">
          Explorar recetas
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
      {favorites.map((f) => (
        <MealCard key={f.id} meal={{ idMeal: f.id, strMeal: f.name, strMealThumb: f.thumb }} />
      ))}
    </div>
  );
}
