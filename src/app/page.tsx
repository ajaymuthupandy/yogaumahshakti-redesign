import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Quote from "@/components/Quote";
import Meaning from "@/components/Meaning";
import Classes from "@/components/Classes";
import Schedule from "@/components/Schedule";
import Story from "@/components/Story";
import Shala from "@/components/Shala";
import Programs from "@/components/Programs";
import Training from "@/components/Training";
import Private from "@/components/Private";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[80] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Quote />
        <Meaning />
        <Classes />
        <Schedule />
        <Story />
        <Shala />
        <Programs />
        <Training />
        <Private />
        <Contact />
      </main>
      <Footer />

      <Motion />
    </>
  );
}
