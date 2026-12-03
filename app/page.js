import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import RandomMeal from "@/components/RandomMeal";
import SearchForm from "@/components/SearchForm";
import { getAreas, getCategories } from "@/lib/mealdb";

const LETTERS = "abcdefghijklmnopqrstuvwyz".split("");
const FEATURED_AREAS = ["Mexican", "Italian", "Japanese", "Indian", "Spanish", "French", "Thai", "Chinese", "Moroccan", "Greek", "American", "Peruvian"];
const TILE_COLORS = ["bg-brand", "bg-sky", "bg-accent", "bg-surface"];

export default function Home() {
  return (
    <div className="space-y-20">
      <section className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
        <div>
          <p className="brut-sm mb-6 inline-block -rotate-2 bg-accent px-3 py-1 text-xs font-bold uppercase tracking-widest text-white">
            Nº 01 · Recetario abierto
          </p>
          <h1 className="font-display text-6xl leading-[0.9] text-ink sm:text-8xl">
            ¿Qué
            <br />
            cocinamos{" "}
            <span className="relative inline-block">
              <span className="relative z-10 italic">hoy</span>
              <span className="absolute inset-x-0 bottom-2 -z-0 h-5 bg-brand sm:h-8" />
            </span>
            ?
          </h1>
        </div>
        <div className="space-y-5">
          <p className="border-l-4 border-accent pl-4 text-lg text-muted">
            Cientos de recetas de todo el mundo, con ingredientes, pasos y vídeo. Sin anuncios, sin historias de la abuela.
          </p>
          <SearchForm large />
        </div>
      </section>

      <section>
        <RandomMeal />
      </section>

      <section>
        <SectionHeader index="01" title="Categorías" />
        <Suspense fallback={<TileSkeleton />}>
          <Categories />
        </Suspense>
      </section>

      <section>
        <SectionHeader index="02" title="Cocinas del mundo" href="/paises" link="Todos los países" />
        <Suspense fallback={<div className="brut h-14 animate-pulse bg-surface" />}>
          <Areas />
        </Suspense>
      </section>

      <section>
        <SectionHeader index="03" title="De la A a la Z" />
        <div className="grid grid-cols-5 border-l-2 border-t-2 border-line sm:grid-cols-9 lg:grid-cols-[repeat(13,minmax(0,1fr))]">
          {LETTERS.map((l) => (
            <Link
              key={l}
              href={`/buscar?letra=${l}`}
              className="grid aspect-square place-items-center border-b-2 border-r-2 border-line bg-surface font-display text-2xl uppercase text-ink transition hover:bg-ink hover:text-brand"
            >
              {l}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ index, title, href, link }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b-2 border-line pb-3">
      <h2 className="flex items-baseline gap-3 font-display text-4xl text-ink sm:text-5xl">
        <span className="font-sans text-sm font-bold text-accent">/{index}</span>
        {title}
      </h2>
      {href && (
        <Link href={href} className="brut-sm brut-hover bg-ink px-4 py-2 text-xs font-bold uppercase tracking-widest text-paper">
          {link} →
        </Link>
      )}
    </div>
  );
}

async function Categories() {
  const categories = await getCategories();
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
      {categories.map((c, i) => (
        <Link
          key={c.idCategory}
          href={`/categoria/${encodeURIComponent(c.strCategory)}`}
          className={`brut brut-hover group flex flex-col ${TILE_COLORS[i % TILE_COLORS.length]}`}
        >
          <div className="relative aspect-[4/3] w-full">
            <Image
              src={c.strCategoryThumb}
              alt=""
              fill
              sizes="(max-width: 640px) 45vw, 160px"
              className="object-contain p-2 transition group-hover:-rotate-6 group-hover:scale-110"
            />
          </div>
          <span className="border-t-2 border-line bg-surface px-2 py-1.5 text-xs font-bold uppercase tracking-wide text-ink">
            {c.strCategory}
          </span>
        </Link>
      ))}
    </div>
  );
}

async function Areas() {
  const areas = await getAreas();
  const available = new Set(areas.map((a) => a.strArea));
  return (
    <div className="flex flex-wrap gap-3">
      {FEATURED_AREAS.filter((a) => available.has(a)).map((a, i) => (
        <Link
          key={a}
          href={`/pais/${encodeURIComponent(a)}`}
          className={`brut-sm brut-hover bg-surface px-4 py-2 text-sm font-bold uppercase tracking-wide text-ink hover:bg-brand hover:text-on-brand ${
            i % 3 === 0 ? "-rotate-1" : i % 3 === 1 ? "rotate-1" : ""
          }`}
        >
          {a}
        </Link>
      ))}
    </div>
  );
}

function TileSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
      {Array.from({ length: 14 }, (_, i) => (
        <div key={i} className="brut h-32 animate-pulse bg-surface" />
      ))}
    </div>
  );
}
