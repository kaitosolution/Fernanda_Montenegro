import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { About } from "@/components/sections/About";
import { Treatments } from "@/components/sections/Treatments";
import { Journey } from "@/components/sections/Journey";
import { Clinic } from "@/components/sections/Clinic";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { Contact } from "@/components/sections/Contact";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { MotionOrchestrator } from "@/components/motion/MotionOrchestrator";
import { Cursor } from "@/components/motion/Cursor";
import { buildStructuredData, jsonLdString } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(buildStructuredData()) }}
      />
      <a href="#conteudo" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Manifesto />
        <About />
        <Treatments />
        <Journey />
        <Clinic />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <SmoothScroll />
      <MotionOrchestrator />
      <Cursor />
    </>
  );
}
