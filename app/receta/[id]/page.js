import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import FavoriteButton from "@/components/FavoriteButton";
import { getMeal } from "@/lib/mealdb";
import { getIngredients, getSteps, ingredientImage, mealOrigin, youtubeEmbed } from "@/lib/meal-utils";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const meal = await getMeal(id);
  return { title: meal?.strMeal ?? "Receta" };
}

export default function RecipePage({ params }) {
  return (
    <Suspense fallback={<RecipeSkeleton />}>
      <Recipe params={params} />
    </Suspense>
  );
}

async function Recipe({ params }) {
  const { id } = await params;
  const meal = await getMeal(id);
  if (!meal) notFound();

  const ingredients = getIngredients(meal);
  const steps = getSteps(meal.strInstructions);
  const video = youtubeEmbed(meal.strYoutube);
  const origin = mealOrigin(meal);
  const tags = meal.strTags?.split(",").map((t) => t.trim()).filter(Boolean) ?? [];

  return (
    <article className="space-y-14">
      <header className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-12">
        <div className="relative">
          <div className="absolute inset-0 translate-x-3 translate-y-3 border-2 border-line bg-brand" aria-hidden="true" />
          <div className="relative aspect-square overflow-hidden border-2 border-line">
            <Image src={meal.strMealThumb} alt={meal.strMeal} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            {meal.strCategory && (
              <Link href={`/categoria/${encodeURIComponent(meal.strCategory)}`} className="brut-sm brut-hover bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-brand">
                {meal.strCategory}
              </Link>
            )}
            {origin && (
              <Link href={`/pais/${encodeURIComponent(meal.strArea || origin)}`} className="brut-sm brut-hover bg-sky px-3 py-1 text-xs font-bold uppercase tracking-wider text-on-brand">
                ◍ {origin}
              </Link>
            )}
            {tags.map((t) => (
              <span key={t} className="border-2 border-dashed border-line px-3 py-1 text-xs font-bold uppercase tracking-wider text-muted">
                #{t}
              </span>
            ))}
          </div>
          <h1 className="font-display text-5xl leading-[0.95] text-ink sm:text-7xl">{meal.strMeal}</h1>
          <dl className="grid w-fit grid-cols-2 border-2 border-line">
            <div className="border-r-2 border-line bg-surface px-5 py-3">
              <dt className="text-[11px] font-bold uppercase tracking-widest text-muted">Ingredientes</dt>
              <dd className="font-display text-4xl text-ink">{ingredients.length}</dd>
            </div>
            <div className="bg-surface px-5 py-3">
              <dt className="text-[11px] font-bold uppercase tracking-widest text-muted">Pasos</dt>
              <dd className="font-display text-4xl text-ink">{steps.length}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <FavoriteButton variant="full" meal={{ id: meal.idMeal, name: meal.strMeal, thumb: meal.strMealThumb }} />
            {meal.strSource && (
              <a href={meal.strSource} target="_blank" rel="noreferrer" className="brut-sm brut-hover bg-ink px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-paper">
                Fuente original ↗
              </a>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <section>
          <h2 className="mb-5 border-b-2 border-line pb-2 font-display text-4xl text-ink">Ingredientes</h2>
          <ul className="brut bg-surface">
            {ingredients.map((ing, i) => (
              <li key={`${ing.name}-${i}`} className={i > 0 ? "border-t-2 border-line" : ""}>
                <Link href={`/buscar?por=ingrediente&q=${encodeURIComponent(ing.name)}`} className="group flex items-center gap-3 px-4 py-2.5 transition hover:bg-brand">
                  <Image src={ingredientImage(ing.name)} alt="" width={40} height={40} className="h-10 w-10 object-contain transition group-hover:scale-110" />
                  <span className="flex-1 text-sm font-bold capitalize text-ink group-hover:text-on-brand">{ing.name}</span>
                  <span className="text-right text-xs font-bold uppercase tracking-wide text-muted group-hover:text-on-brand">{ing.measure}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-5 border-b-2 border-line pb-2 font-display text-4xl text-ink">Preparación</h2>
          <ol className="space-y-5">
            {steps.map((step, i) => (
              <li key={i} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="font-display text-5xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="border-l-2 border-line pl-4 pt-1 leading-relaxed text-ink">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {video && (
        <section>
          <h2 className="mb-5 border-b-2 border-line pb-2 font-display text-4xl text-ink">Vídeo</h2>
          <div className="brut aspect-video overflow-hidden bg-ink">
            <iframe
              src={video}
              title={`Vídeo de ${meal.strMeal}`}
              className="h-full w-full"
              loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}
    </article>
  );
}

function RecipeSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="brut aspect-square animate-pulse bg-surface" />
      <div className="space-y-4">
        <div className="h-6 w-1/3 animate-pulse bg-ink/10" />
        <div className="h-16 w-3/4 animate-pulse bg-ink/10" />
        <div className="h-4 w-1/2 animate-pulse bg-ink/10" />
      </div>
    </div>
  );
}
