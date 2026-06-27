import ProduitList from "../components/ProduitList";

export const metadata = {
  title: "Nos Produits",
  description:
    "Découvrez notre catalogue de produits high-tech, informatique et gaming chez TechStore.",
};

export default function ProduitsPage() {
  return (
    <section className="px-4 py-6">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-600">
            Catalogue TechStore
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Nos Produits
          </h1>
          <p className="mt-4 text-slate-600">
            Parcourez notre sélection de produits modernes, performants et adaptés à vos besoins.
          </p>
        </div>

        <ProduitList />
      </div>
    </section>
  );
}