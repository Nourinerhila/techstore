import Link from "next/link";

export default function Home() {
  return (
    <section
      className="relative min-h-[80vh] flex items-center justify-center text-center bg-cover bg-center px-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.68), rgba(0,0,0,0.68)), url('https://images.unsplash.com/photo-1518770660439-4636190af475')",
      }}
      aria-label="Présentation de TechStore"
    >
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-blue-500/20 px-4 py-2 text-sm font-medium text-blue-100 mb-5">
          Boutique High-Tech moderne
        </span>

        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight">
          Solutions High-Tech pour particuliers et professionnels
        </h1>

        <p className="mt-6 text-base md:text-lg text-slate-200 leading-relaxed">
          Découvrez une sélection d’ordinateurs, smartphones, accessoires et équipements gaming choisis pour leur performance, leur fiabilité et leur excellent rapport qualité-prix.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/produits"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-white font-medium shadow-md transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            Découvrir les produits
          </Link>

          <Link
            href="/inscription"
            className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-white font-medium backdrop-blur-sm transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40"
          >
            Créer un compte
          </Link>
        </div>
      </div>
    </section>
  );
}