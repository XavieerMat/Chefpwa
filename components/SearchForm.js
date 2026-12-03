export default function SearchForm({ defaultValue = "", defaultMode = "nombre", large = false }) {
  return (
    <form action="/buscar" role="search" className={`brut flex w-full flex-col bg-surface ${large ? "" : "sm:flex-row"}`}>
      <div className="relative flex-1">
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" />
          <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
        </svg>
        <input
          type="search"
          name="q"
          defaultValue={defaultValue}
          placeholder="Pasta, chicken, curry…"
          aria-label="Buscar"
          className={`w-full border-0 bg-transparent pl-12 pr-4 font-medium text-ink placeholder:text-muted focus:bg-brand/20 focus:outline-none ${
            large ? "py-4 text-lg" : "py-3 text-sm"
          }`}
        />
      </div>
      <div className={`flex border-t-2 border-line ${large ? "" : "sm:border-l-2 sm:border-t-0"}`}>
        <select
          name="por"
          defaultValue={defaultMode}
          aria-label="Buscar por"
          className="flex-1 border-0 border-r-2 border-line bg-transparent px-3 text-xs font-bold uppercase tracking-wide text-ink focus:bg-brand/20 focus:outline-none"
        >
          <option value="nombre">Nombre</option>
          <option value="ingrediente">Ingrediente</option>
        </select>
        <button
          type="submit"
          className={`flex-1 bg-ink px-6 font-bold uppercase tracking-widest text-brand transition hover:bg-accent hover:text-white sm:flex-none ${
            large ? "py-4" : "py-3 text-sm"
          }`}
        >
          Buscar
        </button>
      </div>
    </form>
  );
}
