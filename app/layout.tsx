import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta"
});

export const metadata: Metadata = {
  title: "MayimavaStore | Marketplace Panafricaine",
  description:
    "MayimavaStore connecte vendeurs, acheteurs et entrepreneurs à travers toute l’Afrique. Rejoignez la liste d’attente pour la marketplace panafricaine."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={plusJakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
