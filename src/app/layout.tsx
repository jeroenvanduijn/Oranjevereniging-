import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Oranjevereniging Katwijk a/d Rijn | Sinds 1913",
  description: "De Oranjevereniging Katwijk aan den Rijn organiseert jaarlijks diverse evenementen waaronder Oranjerock, Oranjedance, de Sloepenstoet en Lampionnenoptocht. Al meer dan 110 jaar verbonden met het Huis van Oranje.",
  keywords: "Oranjevereniging, Katwijk aan den Rijn, Oranjerock, Oranjedance, Sloepenstoet, Lampionnenoptocht, evenementen, feesten, Koningsdag",
  authors: [{ name: "Oranjevereniging Katwijk a/d Rijn" }],
  openGraph: {
    title: "Oranjevereniging Katwijk a/d Rijn",
    description: "Al meer dan 110 jaar vieren wij samen de verbondenheid met het Huis van Oranje",
    type: "website",
    locale: "nl_NL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
