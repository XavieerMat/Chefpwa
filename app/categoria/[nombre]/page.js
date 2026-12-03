import { Suspense } from "react";
import MealGrid, { GridSkeleton } from "@/components/MealGrid";
import PageTitle from "@/components/PageTitle";
import { getCategories, getMealsByCategory } from "@/lib/mealdb";

export async function generateMetadata({ params }) {
  const { nombre } = await params;
  return { title: decodeURIComponent(nombre) };
}

export default function CategoryPage({ params }) {
  return (
    <Suspense fallback={<GridSkeleton />}>
      <Category params={params} />
    </Suspense>
  );
}

async function Category({ params }) {
  const name = decodeURIComponent((await params).nombre);
  const [meals, categories] = await Promise.all([getMealsByCategory(name), getCategories()]);
  const info = categories.find((c) => c.strCategory === name);
  return (
    <>
      <PageTitle eyebrow="Categoría" title={name} back={{ href: "/", label: "Inicio" }}>
        {info && <p className="line-clamp-3">{info.strCategoryDescription.replace(/\[\d+\]/g, "")}</p>}
        <p className="mt-2 text-sm">{meals.length} recetas</p>
      </PageTitle>
      <MealGrid meals={meals} />
    </>
  );
}
