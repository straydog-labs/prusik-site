import About from "@/components/About";
import Closing from "@/components/Closing";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Offer from "@/components/Offer";
import RwwBand from "@/components/RwwBand";
import PullQuote from "@/components/PullQuote";
import Testimonials from "@/components/Testimonials";


export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Offer />
        <PullQuote />
        <RwwBand />
        <About />
        <Testimonials />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
