import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { ServicesPreview } from "@/components/sections/services-preview";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { CTA } from "@/components/sections/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <ServicesPreview />
      <FeaturedProjects />
      <CTA />
    </>
  );
}
