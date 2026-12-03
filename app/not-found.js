import Link from "next/link";

export default function NotFound() {
  return (
    <div className="brut mx-auto max-w-xl -rotate-1 bg-surface p-10 text-center">
      <p className="font-display text-9xl leading-none text-accent">404</p>
      <h1 className="mt-4 font-display text-3xl text-ink">Esta receta no está en el menú</h1>
      <Link href="/" className="brut-sm brut-hover mt-8 inline-block bg-brand px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-on-brand">
        Volver al inicio
      </Link>
    </div>
  );
}
