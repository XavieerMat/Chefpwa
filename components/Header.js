import Link from "next/link";

const links = [
  { href: "/", label: "Inicio", icon: "⌂" },
  { href: "/buscar", label: "Buscar", icon: "⌕" },
  { href: "/paises", label: "Países", icon: "◍" },
  { href: "/favoritos", label: "Favoritos", icon: "♥" },
];

const TICKER = ["Recetas del mundo", "Ingredientes", "Paso a paso", "Vídeos", "Funciona sin conexión", "Guarda tus favoritas"];

export default function Header() {
  return (
    <>
      <div className="overflow-hidden border-b-2 border-line bg-brand text-on-brand" aria-hidden="true">
        <div className="marquee flex w-max gap-8 whitespace-nowrap py-1.5 text-xs font-bold uppercase tracking-widest">
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span key={i}>✺ {t}</span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-30 border-b-2 border-line bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="group flex items-baseline gap-1" aria-label="Chef, inicio">
            <span className="font-display text-3xl leading-none text-ink">Chef</span>
            <span className="h-3 w-3 bg-accent transition group-hover:rotate-45" />
          </Link>

          {/* Escritorio */}
          <nav className="hidden gap-2 text-sm font-bold uppercase tracking-wide sm:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="brut-sm brut-hover bg-surface px-3 py-1.5 text-ink hover:bg-brand hover:text-on-brand"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Móvil: barra inferior */}
      <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 border-2 border-line bg-surface shadow-[4px_4px_0_0_var(--line)] sm:hidden">
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            className={`flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold uppercase text-ink active:bg-brand ${
              i > 0 ? "border-l-2 border-line" : ""
            }`}
          >
            <span className="text-lg leading-none">{l.icon}</span>
            {l.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
