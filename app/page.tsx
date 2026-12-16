import Hero from "./components/Hero";
import Treatments from "./components/Treatments";
import About from "./components/About";
import GiftCard from "./components/GiftCard";
import InstagramCarousel from "./components/InstagramCarousel";
import Location from "./components/Location";

export const metadata = { title: "Nygren Massasje · Tolvsrød Torg" };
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
