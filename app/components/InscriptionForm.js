"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  nom: yup
    .string()
    .required("Le nom est obligatoire")
    .min(5, "Minimum 5 caractères"),
  cin: yup
    .string()
    .required("Le CIN est obligatoire")
    .matches(/^\d{8}$/, "Le CIN doit contenir exactement 8 chiffres"),
  email: yup
    .string()
    .required("L'email est obligatoire")
    .email("Email invalide"),
  password: yup
    .string()
    .required("Le mot de passe est obligatoire")
    .min(6, "Minimum 6 caractères"),
  confirmPassword: yup
    .string()
    .required("Confirmation obligatoire")
    .oneOf([yup.ref("password")], "Les mots de passe ne correspondent pas"),
  accept: yup
    .boolean()
    .oneOf([true], "Vous devez accepter les conditions"),
});

export default function InscriptionForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = () => {
    alert("Inscription réussie");
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  const labelClass = "text-sm font-medium text-slate-700";

  const errorClass = "mt-2 text-sm text-red-500";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-8"
    >
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900">Inscription</h2>
        <p className="mt-2 text-sm text-slate-500">
          Créez votre compte pour accéder à nos produits et services.
        </p>
      </div>

      <div className="mb-5">
        <label htmlFor="nom" className={labelClass}>
          Nom complet
        </label>
        <input
          id="nom"
          type="text"
          {...register("nom")}
          className={inputClass}
          aria-invalid={!!errors.nom}
        />
        <p className={errorClass}>{errors.nom?.message}</p>
      </div>

      <div className="mb-5">
        <label htmlFor="cin" className={labelClass}>
          CIN
        </label>
        <input
          id="cin"
          type="text"
          {...register("cin")}
          className={inputClass}
          aria-invalid={!!errors.cin}
        />
        <p className={errorClass}>{errors.cin?.message}</p>
      </div>

      <div className="mb-5">
        <label htmlFor="email" className={labelClass}>
          Email
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className={inputClass}
          aria-invalid={!!errors.email}
        />
        <p className={errorClass}>{errors.email?.message}</p>
      </div>

      <div className="mb-5">
        <label htmlFor="password" className={labelClass}>
          Mot de passe
        </label>
        <input
          id="password"
          type="password"
          {...register("password")}
          className={inputClass}
          aria-invalid={!!errors.password}
        />
        <p className={errorClass}>{errors.password?.message}</p>
      </div>

      <div className="mb-5">
        <label htmlFor="confirmPassword" className={labelClass}>
          Confirmation du mot de passe
        </label>
        <input
          id="confirmPassword"
          type="password"
          {...register("confirmPassword")}
          className={inputClass}
          aria-invalid={!!errors.confirmPassword}
        />
        <p className={errorClass}>{errors.confirmPassword?.message}</p>
      </div>

      <div className="mb-2 flex items-start gap-3">
        <input
          id="accept"
          type="checkbox"
          {...register("accept")}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        <label htmlFor="accept" className="text-sm text-slate-700">
          J’accepte les conditions générales
        </label>
      </div>
      <p className="mb-6 text-sm text-red-500">{errors.accept?.message}</p>

      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        S’inscrire
      </button>
    </form>
  );
}