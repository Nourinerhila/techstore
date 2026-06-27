"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/inscription", label: "Inscription" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

export default function NavBar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur shadow-sm">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.jpg"
            alt="Logo TechStore"
            width={44}
            height={44}
            className="rounded-full object-cover"
            priority
          />
          <div className="leading-tight">
            <span className="block text-lg font-bold text-slate-900">
              TechStore
            </span>
            <span className="block text-xs text-slate-500">
              Boutique High-Tech
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`transition-colors hover:text-blue-600 ${
                      active ? "text-blue-600 font-semibold" : ""
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href="/inscription"
            className="inline-flex items-center rounded-lg bg-blue-600 px-4 py-2 text-white font-medium shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            S’inscrire
          </Link>
        </div>
      </div>
    </nav>
  );
}