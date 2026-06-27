"use client";

import Image from "next/image";

export default function DetailsProduitCard({ produit }) {
  const acheter = () => {
    alert("Commande confirmée");
  };

  return (
    <article className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg">
      <div className="relative h-40 w-full overflow-hidden bg-white md:h-44">
        <Image
          src={produit.image}
          alt={produit.nom}
          fill
          priority
          className="object-contain p-3"
          sizes="(max-width: 768px) 100vw, 768px"
        />
      </div>

      <div className="p-5 md:p-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
          {produit.categorie}
        </p>

        <h1 className="mt-2 text-2xl md:text-3xl font-bold text-slate-900">
          {produit.nom}
        </h1>

        <p className="mt-4 leading-relaxed text-slate-600">
          {produit.description}
        </p>

        <div className="mt-6 rounded-2xl bg-blue-50 px-5 py-4">
          <p className="text-sm text-slate-500">Prix</p>
          <p className="text-2xl font-bold text-blue-600">
            {produit.prix} DT
          </p>
        </div>

        <button
          onClick={acheter}
          className="mt-6 inline-flex items-center justify-center rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white transition hover:bg-emerald-700"
        >
          Acheter maintenant
        </button>
      </div>
    </article>
  );
}