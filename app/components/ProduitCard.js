import Image from "next/image";
import Link from "next/link";

export default function ProduitCard({ produit }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-white">
        <Image
          src={produit.image}
          alt={produit.nom}
          fill
          className="object-contain p-4 transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="flex flex-col gap-3 p-5">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            {produit.categorie}
          </p>
          <h2 className="mt-2 line-clamp-1 text-lg font-semibold text-slate-900">
            {produit.nom}
          </h2>
        </div>

        <p className="text-xl font-bold text-blue-600">
          {produit.prix} DT
        </p>

        <Link
          href={`/produits/${produit.id}`}
          className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Voir les détails
        </Link>
      </div>
    </article>
  );
}