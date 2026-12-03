import Image from "next/image";
import Link from "next/link";
import FavoriteButton from "./FavoriteButton";

export default function MealCard({ meal, priority = false }) {
  const fav = { id: meal.idMeal, name: meal.strMeal, thumb: meal.strMealThumb };
  const meta = [meal.strCategory, meal.strArea || meal.strCountry].filter(Boolean);
  return (
    <Link href={`/receta/${meal.idMeal}`} className="brut brut-hover group relative flex flex-col bg-surface">
      <div className="relative aspect-square overflow-hidden border-b-2 border-line">
        <Image
          src={meal.strMealThumb}
          alt={meal.strMeal}
          fill
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover grayscale-[35%] transition duration-300 group-hover:scale-105 group-hover:grayscale-0"
        />
        <div className="absolute right-2 top-2">
          <FavoriteButton meal={fav} />
        </div>
        {meta.length > 0 && (
          <span className="absolute bottom-2 left-2 border-2 border-line bg-brand px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-on-brand">
            {meta.join(" · ")}
          </span>
        )}
      </div>
      <div className="flex flex-1 items-start justify-between gap-2 p-3 sm:p-4">
        <h3 className="line-clamp-2 font-display text-lg leading-tight text-ink sm:text-xl">{meal.strMeal}</h3>
        <span className="mt-1 text-lg leading-none text-ink transition group-hover:translate-x-1 group-hover:text-accent">→</span>
      </div>
    </Link>
  );
}
