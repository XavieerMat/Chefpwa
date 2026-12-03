/** Junta strIngredient1..20 y strMeasure1..20 en una lista limpia */
export function getIngredients(meal) {
  const list = [];
  for (let i = 1; i <= 20; i++) {
    const name = meal[`strIngredient${i}`]?.trim();
    if (!name) continue;
    list.push({ name, measure: meal[`strMeasure${i}`]?.trim() ?? "" });
  }
  return list;
}

export function ingredientImage(name, size = "small") {
  return `https://www.themealdb.com/images/ingredients/${encodeURIComponent(name)}-${size}.png`;
}

/** Separa las instrucciones en pasos legibles */
export function getSteps(instructions = "") {
  return instructions
    .split(/\r?\n+/)
    .map((s) => s.replace(/^\s*(step\s*\d+[:.]?|\d+[.)])\s*/i, "").trim())
    .filter((s) => s.length > 2);
}

/** Convierte un enlace de YouTube al formato embebido */
export function youtubeEmbed(url) {
  if (!url) return null;
  const id = url.match(/[?&]v=([^&]+)/)?.[1] ?? url.split("/").pop();
  return id ? `https://www.youtube-nocookie.com/embed/${id}` : null;
}

export function mealOrigin(meal) {
  return meal.strArea || meal.strCountry || null;
}
