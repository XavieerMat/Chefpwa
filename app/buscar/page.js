import { Suspense } from "react";
import MealGrid, { GridSkeleton } from "@/components/MealGrid";
import PageTitle from "@/components/PageTitle";
import SearchForm from "@/components/SearchForm";
import { getMealsByIngredient, getMealsByLetter, searchMeals } from "@/lib/mealdb";

export const metadata = { title: "Buscar" };

export default function SearchPage({ searchParams }) {
  return (
    <Suspense fallback={<GridSkeleton />}>
      <Results searchParams={searchParams} />
    </Suspense>
  );
}

async function Results({ searchParams }) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const mode = sp.por === "ingrediente" ? "ingrediente" : "nombre";
  const letter = typeof sp.letra === "string" ? sp.letra.slice(0, 1).toLowerCase() : "";

  let meals = null;
  let title = "Buscar recetas";
  if (q) {
    meals = mode === "ingrediente" ? await getMealsByIngredient(q) : await searchMeals(q);
    title = mode === "ingrediente" ? `Con “${q}”` : `“${q}”`;
  } else if (letter) {
    meals = await getMealsByLetter(letter);
    title = `Recetas con ${letter.toUpperCase()}`;
  }

  return (
    <>
      <PageTitle eyebrow={meals ? `${meals.length} resultados` : "Buscador"} title={title} />
      <div className="mb-8">
        <SearchForm defaultValue={q} defaultMode={mode} />
      </div>
      {meals ? (
        <MealGrid
          meals={meals}
          empty={
            mode === "ingrediente"
              ? "Sin resultados. Prueba el ingrediente en inglés, por ejemplo “chicken breast” o “garlic”."
              : "Sin resultados. Prueba con otra palabra (las recetas están en inglés)."
          }
        />
      ) : (
        <p className="text-muted">
          Escribe el nombre de un plato o un ingrediente. Las recetas de TheMealDB están en inglés.
        </p>
      )}
    </>
  );
}
