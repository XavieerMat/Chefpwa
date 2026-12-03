import MealCard from "./MealCard";

export default function MealGrid({ meals, empty = "No encontramos recetas." }) {
  if (!meals?.length) {
    return (
      <div className="brut bg-surface p-10 text-center">
        <p className="font-display text-5xl text-accent">¡Vaya!</p>
        <p className="mt-3 text-muted">{empty}</p>
      </div>
    );
  }
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
      {meals.map((meal, i) => (
        <MealCard key={meal.idMeal} meal={meal} priority={i < 4} />
      ))}
    </div>
  );
}

export function GridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="brut bg-surface">
          <div className="aspect-square animate-pulse border-b-2 border-line bg-ink/10" />
          <div className="space-y-2 p-4">
            <div className="h-4 w-3/4 animate-pulse bg-ink/10" />
            <div className="h-3 w-1/2 animate-pulse bg-ink/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
