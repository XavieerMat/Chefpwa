import Link from "next/link";

export default function PageTitle({ eyebrow, title, children, back }) {
  return (
    <div className="mb-8 border-b-2 border-line pb-6 sm:mb-10">
      {back && (
        <Link
          href={back.href}
          className="brut-sm brut-hover mb-5 inline-block bg-surface px-3 py-1 text-xs font-bold uppercase tracking-widest text-ink"
        >
          ← {back.label}
        </Link>
      )}
      {eyebrow && (
        <p className="mb-2 inline-block bg-ink px-2 py-0.5 text-xs font-bold uppercase tracking-widest text-brand">{eyebrow}</p>
      )}
      <h1 className="font-display text-5xl leading-none text-ink sm:text-7xl">{title}</h1>
      {children && <div className="mt-4 max-w-2xl text-muted">{children}</div>}
    </div>
  );
}
