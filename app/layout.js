import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/Navbar";
import Footer from "./_components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Camping Moulin Jacquot – La Belle Étoile | Accolay, Bourgogne",
  description:
    "Camping nature et premium en Bourgogne, à Accolay. Mobil-homes, tipis, emplacements au bord de la rivière. Venez vous ressourcer au cœur de la nature.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${geistSans.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
