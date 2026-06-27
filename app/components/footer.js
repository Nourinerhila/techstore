import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white mt-12">
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold">TechStore</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Votre boutique spécialisée dans les produits high-tech, l’informatique, le gaming et les accessoires électroniques.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Liens utiles
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/produits" className="text-slate-300 transition hover:text-white">
                  Produits
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 transition hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/inscription" className="text-slate-300 transition hover:text-white">
                  Inscription
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Suivez-nous
            </h3>
            <div className="mt-4 flex flex-col gap-2 text-sm">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 transition hover:text-blue-400"
              >
                Facebook
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 transition hover:text-pink-400"
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-slate-300 transition hover:text-blue-300"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-800 pt-4 text-center text-sm text-slate-400">
          <p>© 2026 TechStore. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}