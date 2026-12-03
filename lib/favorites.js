"use client";

import { useSyncExternalStore } from "react";

const KEY = "chef-favoritos";
const EVENT = "chef-favoritos-change";
const EMPTY = [];
let cacheRaw = null;
let cacheList = EMPTY;

function read() {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {}
  if (raw === cacheRaw) return cacheList;
  cacheRaw = raw;
  try {
    cacheList = raw ? JSON.parse(raw) : EMPTY;
  } catch {
    cacheList = EMPTY;
  }
  return cacheList;
}

function write(list) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useFavorites() {
  const favorites = useSyncExternalStore(subscribe, read, () => EMPTY);

  const isFavorite = (id) => favorites.some((f) => f.id === id);

  const toggle = (meal) => {
    const list = read();
    write(
      list.some((f) => f.id === meal.id)
        ? list.filter((f) => f.id !== meal.id)
        : [meal, ...list]
    );
  };

  const add = (meal) => {
    const list = read();
    if (!list.some((f) => f.id === meal.id)) write([meal, ...list]);
  };

  const remove = (id) => write(read().filter((f) => f.id !== id));

  return { favorites, isFavorite, toggle, add, remove };
}
