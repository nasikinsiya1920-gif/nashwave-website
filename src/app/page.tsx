import About from "@/components/About";
import AudienceHorizontal from "@/components/AudienceHorizontal";
import CleverCut from "@/components/CleverCut";
import Contact from "@/components/Contact";
import FeatureVideo from "@/components/FeatureVideo";
import Faq from "@/components/Faq";
import FinalCta from "@/components/FinalCta";
import Hero from "@/components/Hero";
import MorphLogo from "@/components/MorphLogo";
import ServiceStack from "@/components/ServiceStack";
import Tagline from "@/components/Tagline";
import TextBands from "@/components/TextBands";
import WhyUs from "@/components/WhyUs";
import WorkCarousel from "@/components/WorkCarousel";
import { brandVideo } from "@/lib/content";

// Homepage. CTAs here scroll to the on-page #contact section; other pages link to /contact.
export default function Home() {
  return (
    <main className="overflow-x-clip bg-sand text-ink">
      <MorphLogo />
      <Hero />
      <Tagline />
      {/* Brand video, full width (hidden until a file is set in `brandVideo`). */}
      <FeatureVideo copy={brandVideo} name="brand_video" fullFrame />
      {/* "See the work move" showreel is hidden for now — re-add <Showreel /> here (and its import) to show it. */}
      <About />
      <ServiceStack showAllLink />
      <TextBands />
      <AudienceHorizontal ctaHref="#contact" />
      <WorkCarousel />
      <CleverCut />
      <WhyUs count={3} />
      {/* Common questions (prices, who we work with, where we are), also given to Google as FAQ data. */}
      <Faq className="border-t border-plum/15 bg-sand" />
      {/* "Brands that chose to move with us" (ClientLogos + Testimonials) is hidden on the homepage
          until real clients are available (ClientLogos is not used on any page right now). */}
      {/* Starter plans and the enquiry form, in one section. */}
      <Contact plans />
      {/* The Nashwave film, near the end of the page. */}
      <FeatureVideo name="brand_film" className="pt-14 md:pt-20 lg:pt-28" />
      <FinalCta ctaHref="#contact" />
    </main>
  );
}
