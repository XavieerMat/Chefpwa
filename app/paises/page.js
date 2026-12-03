import Link from "next/link";
import { Suspense } from "react";
import PageTitle from "@/components/PageTitle";
import { getAreas } from "@/lib/mealdb";

export const metadata = { title: "Países" };

export default function AreasPage() {
  return (
    <>
      <PageTitle eyebrow="Explora" title="Cocinas del mundo">
        Elige un país para ver sus recetas.
      </PageTitle>
      <Suspense fallback={<div className="brut h-64 animate-pulse bg-surface" />}>
        <AreaList />
      </Suspense>
    </>
  );
}

async function AreaList() {
  const areas = await getAreas();
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {areas.map((a, i) => (
        <Link
          key={a.strArea}
          href={`/pais/${encodeURIComponent(a.strArea)}`}
          className="brut-sm brut-hover group flex items-center justify-between bg-surface px-4 py-3 hover:bg-brand"
        >
          <span>
            <span className="block font-display text-xl leading-tight text-ink group-hover:text-on-brand">{a.strArea}</span>
            {a.strCountry && <span className="block text-[11px] font-bold uppercase tracking-wider text-muted group-hover:text-on-brand">{a.strCountry}</span>}
          </span>
          <span className="text-xs font-bold text-muted group-hover:text-on-brand">{String(i + 1).padStart(2, "0")}</span>
        </Link>
      ))}
    </div>
  );
}
