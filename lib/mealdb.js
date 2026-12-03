import { cacheLife } from "next/cache";

// API pública y gratuita de TheMealDB (la clave de prueba "1" es gratis)
export const API_BASE = "https://www.themealdb.com/api/json/v1/1";

async function get(path) {
  const res = await fetch(`${API_BASE}/${path}`);
  if (!res.ok) throw new Error(`TheMealDB respondió ${res.status} en ${path}`);
  return res.json();
}

/** Todas las categorías con imagen y descripción */
export async function getCategories() {
  "use cache";
  cacheLife("days");
  const data = await get("categories.php");
  return data.categories ?? [];
}

/** Lista de cocinas por país */
export async function getAreas() {
  "use cache";
  cacheLife("days");
  const data = await get("list.php?a=list");
  return data.meals ?? [];
}

/** Platos de una categoría (solo id, nombre e imagen) */
export async function getMealsByCategory(category) {
  "use cache";
  cacheLife("hours");
  const data = await get(`filter.php?c=${encodeURIComponent(category)}`);
  return data.meals ?? [];
}

/** Platos de un país / cocina */
export async function getMealsByArea(area) {
  "use cache";
  cacheLife("hours");
  const data = await get(`filter.php?a=${encodeURIComponent(area)}`);
  return data.meals ?? [];
}

/** Platos que llevan un ingrediente principal */
export async function getMealsByIngredient(ingredient) {
  "use cache";
  cacheLife("hours");
  const data = await get(
    `filter.php?i=${encodeURIComponent(ingredient.trim().replace(/\s+/g, "_"))}`
  );
  return data.meals ?? [];
}

/** Buscar platos por nombre */
export async function searchMeals(query) {
  "use cache";
  cacheLife("hours");
  const data = await get(`search.php?s=${encodeURIComponent(query)}`);
  return data.meals ?? [];
}

/** Platos que empiezan por una letra */
export async function getMealsByLetter(letter) {
  "use cache";
  cacheLife("hours");
  const data = await get(`search.php?f=${encodeURIComponent(letter)}`);
  return data.meals ?? [];
}

/** Detalle completo de un plato */
export async function getMeal(id) {
  "use cache";
  cacheLife("hours");
  const data = await get(`lookup.php?i=${encodeURIComponent(id)}`);
  return data.meals?.[0] ?? null;
}
