import InscriptionForm from "../components/InscriptionForm";

export const metadata = {
  title: "Inscription",
  description:
    "Créez votre compte TechStore pour accéder à nos produits high-tech et informatiques.",
};

export default function InscriptionPage() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-600">
            Rejoignez TechStore
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Créer un compte
          </h1>
          <p className="mt-4 text-slate-600">
            Inscrivez-vous pour profiter d’une expérience plus rapide et personnalisée.
          </p>
        </div>

        <InscriptionForm />
      </div>
    </section>
  );
}