import GlassHero from "@/components/GlassHero";
import TaglineReveal from "@/components/TaglineReveal";
import Benefits from "@/components/Benefits";
import HowItWorks from "@/components/HowItWorks";
import Proof from "@/components/Proof";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <GlassHero />
      <TaglineReveal />
      <Reveal><Benefits /></Reveal>
      <Reveal><HowItWorks /></Reveal>
      <Reveal><Proof /></Reveal>
      <Reveal><Faq /></Reveal>
      <Reveal><FinalCta /></Reveal>
    </>
  );
}
