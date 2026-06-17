import Background from "@/components/Background";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Philosophy from "@/components/Philosophy";
import Foundation from "@/components/Foundation";
import Tracks from "@/components/Tracks";
import Method from "@/components/Method";
import Curriculum from "@/components/Curriculum";
import Projects from "@/components/Projects";
import Instructor from "@/components/Instructor";
import Features from "@/components/Features";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <Background />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Stats />
        <Philosophy />
        <Foundation />
        <Tracks />
        <Method />
        <Curriculum />
        <Projects />
        <Instructor />
        <Features />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
