import { Suspense } from "react";
import MealGrid, { GridSkeleton } from "@/components/MealGrid";
import PageTitle from "@/components/PageTitle";
import { getMealsByArea } from "@/lib/mealdb";

export async function generateMetadata({ params }) {
  const { nombre } = await params;
  return { title: `Cocina ${decodeURIComponent(nombre)}` };
}

export default function AreaPage({ params }) {
  return (
    <Suspense fallback={<GridSkeleton />}>
      <Area params={params} />
    </Suspense>
  );
}

async function Area({ params }) {
  const name = decodeURIComponent((await params).nombre);
  const meals = await getMealsByArea(name);
  return (
    <>
      <PageTitle eyebrow="Cocina" title={name} back={{ href: "/paises", label: "Países" }}>
        <p className="text-sm">{meals.length} recetas</p>
      </PageTitle>
      <MealGrid meals={meals} empty="Todavía no hay recetas de esta cocina." />
    </>
  );
}
