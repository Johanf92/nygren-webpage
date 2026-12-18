import { siteUrl } from "./lib/site";
import Hero from "./components/Hero";
import Treatments from "./components/Treatments";
import About from "./components/About";
import GiftCard from "./components/GiftCard";
import InstagramCarousel from "./components/InstagramCarousel";
import Location from "./components/Location";

const title = "Nygren Massasje | Tønsberg";
const description =
  "Massasje hos Caroline Nygren på Tolvsrød Torg i Tønsberg. Se behandlinger og priser, bestill time eller kjøp gavekort.";
export const metadata = {
  alternates: { canonical: `${siteUrl}/` },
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
