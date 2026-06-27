import produits from "../../data/produits";
import DetailsProduitCard from "../../components/DetailsProduitCard";

export default async function ProduitDetailsPage({ params }) {
  const { id } = await params;

  const produit = produits.find(
    (p) => p.id === Number(id)
  );

  if (!produit) {
    return (
      <h1 className="text-center text-2xl mt-10">
        Produit introuvable
      </h1>
    );
  }

  return (
    <div>
      <DetailsProduitCard produit={produit} />
    </div>
  );
}