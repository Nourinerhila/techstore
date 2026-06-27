import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/header";
import NavBar from "./components/navbar";
import Footer from "./components/footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  metadataBase: new URL("https://www.techstore.com"),
  title: {
    default: "TechStore — Boutique High-Tech",
    template: "%s | TechStore",
  },
  description:
    "TechStore propose des ordinateurs, smartphones, accessoires et solutions gaming avec livraison rapide, support fiable et prix compétitifs.",
  keywords: [
    "TechStore",
    "boutique high-tech",
    "informatique",
    "gaming",
    "smartphones",
    "ordinateurs",
    "accessoires",
  ],
  authors: [{ name: "TechStore" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "TechStore — Boutique High-Tech",
    description:
      "Découvrez les meilleurs produits high-tech, gaming et informatiques chez TechStore.",
    url: "https://www.techstore.com",
    siteName: "TechStore",
    locale: "fr_FR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({children}) {
  return (
    <html lang="fr">
      <body className={`${poppins.variable} font-sans bg-slate-50 text-slate-900`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <NavBar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}