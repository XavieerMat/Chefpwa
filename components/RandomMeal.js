"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

const RANDOM_URL = "https://www.themealdb.com/api/json/v1/1/random.php";

async function fetchRandom() {
  const res = await fetch(RANDOM_URL, { cache: "no-store" });
  if (!res.ok) throw new Error("random.php");
  const data = await res.json();
  return data.meals?.[0] ?? null;
}

export default function RandomMeal() {
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const apply = useCallback((promise, isCurrent = () => true) => {
    promise
      .then((m) => {
        if (!isCurrent()) return;
        setMeal(m);
        setError(false);
      })
      .catch(() => isCurrent() && setError(true))
      .finally(() => isCurrent() && setLoading(false));
  }, []);

  // Primera receta al montar
  useEffect(() => {
    let current = true;
    apply(fetchRandom(), () => current);
    return () => {
      current = false;
    };
  }, [apply]);

  const load = () => {
    setLoading(true);
    apply(fetchRandom());
  };

  return (
    <div className="brut relative bg-surface md:grid md:grid-cols-[1.1fr_1fr]">
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-line md:aspect-auto md:min-h-96 md:border-b-0 md:border-r-2">
        {meal ? (
          <Image
            src={meal.strMealThumb}
            alt={meal.strMeal}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={`object-cover transition-opacity ${loading ? "opacity-50" : ""}`}
          />
        ) : (
          <div className="h-full w-full animate-pulse bg-ink/10" />
        )}
      </div>
      <div className="flex flex-col justify-center gap-5 bg-sky/30 p-6 sm:p-10">
        <span className="brut-sm w-fit rotate-2 bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
          Sorpresa del chef
        </span>
        {error ? (
          <p className="text-muted">No pudimos cargar una receta. ¿Estás sin conexión?</p>
        ) : meal ? (
          <>
            <h2 className="font-display text-4xl leading-none text-ink sm:text-5xl">{meal.strMeal}</h2>
            <p className="text-xs font-bold uppercase tracking-widest text-ink">
              {[meal.strCategory, meal.strArea || meal.strCountry].filter(Boolean).join(" · ")}
            </p>
            <p className="line-clamp-3 border-l-4 border-ink pl-3 text-sm leading-relaxed text-muted">{meal.strInstructions}</p>
          </>
        ) : (
          <div className="space-y-3">
            <div className="h-10 w-3/4 animate-pulse bg-ink/10" />
            <div className="h-4 w-1/3 animate-pulse bg-ink/10" />
            <div className="h-16 animate-pulse bg-ink/10" />
          </div>
        )}
        <div className="flex flex-wrap gap-3">
          {meal && !error && (
            <Link
              href={`/receta/${meal.idMeal}`}
              className="brut-sm brut-hover bg-brand px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-on-brand"
            >
              Ver receta
            </Link>
          )}
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="brut-sm brut-hover bg-surface px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-ink disabled:opacity-50"
          >
            {loading ? "Cocinando…" : "↻ Otra receta"}
          </button>
        </div>
      </div>
    </div>
  );
}
