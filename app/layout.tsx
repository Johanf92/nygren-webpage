import { connection } from "next/server";
import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";

export const metadata: Metadata = {
  title: "Nygren Massasje | Behandlinger og priser",
  description:
    "Massasje, gravidmassasje, barnemassasje, lymfedrenasje, vipper og bryn og hårfjerning hos Caroline Nygren. Se behandlinger og priser, og bestill time i Timma.",
  // Keep both the Vercel site and previews out of search until domain launch.
  robots: { index: false, follow: false },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Generate HTML with a fresh script nonce per document request.
  await connection();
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
