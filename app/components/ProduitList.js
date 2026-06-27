"use client";

import { useState } from "react";
import produits from "../data/produits";
import ProduitCard from "./ProduitCard";

export default function ProduitList() {
  const [search, setSearch] = useState("");

  const produitsFiltres = produits.filter((produit) =>
    produit.nom.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="space-y-8">
      <div className="max-w-xl">
        <label
          htmlFor="search"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Rechercher un produit
        </label>
        <input
          id="search"
          type="text"
          placeholder="Ex : clavier, smartphone, casque..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {produitsFiltres.length > 0 ? (
          produitsFiltres.map((produit) => (
            <ProduitCard key={produit.id} produit={produit} />
          ))
        ) : (
          <p className="text-sm text-slate-500">
            Aucun produit trouvé pour cette recherche.
          </p>
        )}
      </div>
    </section>
  );
}