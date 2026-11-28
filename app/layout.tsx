import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://carolinenygren.no"),
  title: "Massasje på Tolvsrød i Tønsberg | Nygren Massasje",
  description: "Nygren Massasje på Tolvsrød i Tønsberg tilbyr klassisk massasje, velværemassasje, gravidmassasje, barnemassasje og lymfedrenasje. Se priser og bestill time.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "nb_NO",
    siteName: "Nygren Massasje",
    title: "Massasje på Tolvsrød i Tønsberg | Nygren Massasje",
    description: "Massasje og velvære hos Caroline Nygren på Tolvsrød Torg i Tønsberg. Se behandlinger, priser og bestill time.",
    url: "/",
  },
  twitter: { card: "summary" },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb">
      <body className="antialiased">{children}</body>
    </html>
  );
}
