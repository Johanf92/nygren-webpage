import { headers } from "next/headers";
import { siteHost } from "./lib/site";
import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host")?.toLowerCase();
  const publicSite =
    process.env.VERCEL_ENV === "production" &&
    (host === siteHost || host === "carolinenygren.no");

  return {
    title: "Nygren Massasje | Behandlinger og priser",
    description:
      "Massasje, gravidmassasje, barnemassasje, lymfedrenasje, vipper og bryn og hårfjerning hos Caroline Nygren. Se behandlinger og priser, og bestill time i Timma.",
    robots: { index: publicSite, follow: publicSite },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nb">
      <body className="antialiased">
        <Header />
        {children}
        <Footer />
        <BookingModal />
      </body>
    </html>
  );
}
