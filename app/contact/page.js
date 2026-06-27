import ContactForm from "../components/ContactForm";

export const metadata = {
  title: "Contact",
  description:
    "Contactez TechStore pour toute question sur nos produits, commandes et services.",
};

export default function ContactPage() {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-blue-600">
            Support & assistance
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Contact
          </h1>
          <p className="mt-4 text-slate-600">
            Une question, une demande ou un besoin d’assistance ? Nous sommes là pour vous répondre.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <ContactForm />

          <aside className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-lg md:p-8">
            <h2 className="text-2xl font-bold text-slate-900">Nos coordonnées</h2>

            <div className="mt-6 space-y-4 text-slate-700">
              <p>
                <span className="font-semibold">Adresse :</span> 10 Rue de l'Innovation, Tunis
              </p>

              <p>
                <span className="font-semibold">Téléphone :</span> +216 71 123 456
              </p>

              <p>
                <span className="font-semibold">Email :</span>{" "}
                <a
                  href="mailto:contact@techstore.tn"
                  className="text-blue-600 hover:underline"
                >
                  contact@techstore.tn
                </a>
              </p>

              <p>
                <span className="font-semibold">Horaires :</span> Lun - Ven : 08h00 - 18h00
              </p>

              <p className="leading-relaxed text-slate-600">
                TechStore est votre partenaire pour découvrir les dernières innovations technologiques.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}