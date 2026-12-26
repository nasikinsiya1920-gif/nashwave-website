import About from "@/components/About";
import Approach from "@/components/Approach";
import AudienceHorizontal from "@/components/AudienceHorizontal";
import Contact from "@/components/Contact";
import FeatureVideo from "@/components/FeatureVideo";
import FinalCta from "@/components/FinalCta";
import Hero from "@/components/Hero";
import MorphLogo from "@/components/MorphLogo";
import ServiceStack from "@/components/ServiceStack";
import Tagline from "@/components/Tagline";
import TextBands from "@/components/TextBands";
import WhyUs from "@/components/WhyUs";
import WorkCarousel from "@/components/WorkCarousel";

// Homepage. CTAs here scroll to the on-page #contact section; other pages link to /contact.
export default function Home() {
  return (
    <main className="overflow-x-clip bg-sand text-ink">
      <MorphLogo />
      <Hero />
      <Tagline />
      <FeatureVideo />
      {/* "See the work move" showreel is hidden for now — re-add <Showreel /> here (and its import) to show it. */}
      <About />
      <ServiceStack showAllLink />
      <TextBands />
      <AudienceHorizontal ctaHref="#contact" />
      <WorkCarousel />
      <WhyUs count={3} />
      <Approach ctaHref="#contact" />
      {/* "Brands that chose to move with us" (ClientLogos + Testimonials) is hidden on the homepage
          until real clients are available (ClientLogos is not used on any page right now). */}
      <Contact />
      <FinalCta ctaHref="#contact" />
    </main>
  );
}
