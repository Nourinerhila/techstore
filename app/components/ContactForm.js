"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const schema = yup.object({
  name: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Minimum 4 caractères"),
  email: yup
    .string()
    .required("L'email est obligatoire")
    .email("Email invalide"),
  telephone: yup
    .string()
    .required("Le téléphone est obligatoire")
    .matches(/^\d{8}$/, "Le téléphone doit contenir exactement 8 chiffres"),
  message: yup
    .string()
    .required("Le message est obligatoire")
    .max(30, "Maximum 30 caractères"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data) => {
    alert("Message envoyé !");
    console.log(data);
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200";

  const labelClass = "text-sm font-medium text-slate-700";

  const errorClass = "mt-2 text-sm text-red-500";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg md:p-8"
    >
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Contactez-nous</h2>
        <p className="mt-2 text-sm text-slate-500">
          Remplissez le formulaire et notre équipe vous répondra rapidement.
        </p>
      </div>

      <div className="mb-5">
        <label htmlFor="name" className={labelClass}>
          Nom
        </label>
        <input
          id="name"
          type="text"
          {...register("name")}
          className={inputClass}
          aria-invalid={!!errors.name}
        />
        <p className={errorClass}>{errors.name?.message}</p>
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
        <label htmlFor="telephone" className={labelClass}>
          Téléphone
        </label>
        <input
          id="telephone"
          type="text"
          {...register("telephone")}
          className={inputClass}
          aria-invalid={!!errors.telephone}
        />
        <p className={errorClass}>{errors.telephone?.message}</p>
      </div>

      <div className="mb-6">
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className={inputClass}
          aria-invalid={!!errors.message}
        />
        <p className={errorClass}>{errors.message?.message}</p>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
      >
        Envoyer
      </button>
    </form>
  );
}