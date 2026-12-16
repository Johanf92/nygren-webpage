import Hero from "./components/Hero";
import Treatments from "./components/Treatments";
import About from "./components/About";
import GiftCard from "./components/GiftCard";
import InstagramCarousel from "./components/InstagramCarousel";
import Location from "./components/Location";

const title = "Massasje på Tolvsrød Torg i Tønsberg | Nygren Massasje";
const description =
  "Se behandlinger og priser hos Caroline Nygren på Tolvsrød Torg. Bestill massasje, lymfedrenasje, vipper og bryn eller hårfjerning, eller kjøp gavekort.";
export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Nygren Massasje",
    locale: "nb_NO",
    type: "website",
  },
};
export default function Home() {
  return (
    <main>
      <Hero />
      <Treatments />
      <About />
      <GiftCard />
      <InstagramCarousel />
      <Location />
    </main>
  );
}
