import Hero from "@/components/home/Hero";
import BrandIntro from "@/components/home/BrandIntro";
import ServicesPreview from "@/components/home/ServicesPreview";
import EditorialGallery from "@/components/home/EditorialGallery";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import ChakraSpaPreview from "@/components/home/ChakraSpaPreview";
import ScrollAnimations from "@/components/ui/ScrollAnimations";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollAnimations>
        <BrandIntro />
        <ServicesPreview />
        <ChakraSpaPreview />
        <EditorialGallery />
        <WhyChooseUs />
        <AppointmentCTA />
      </ScrollAnimations>
    </>
  );
}
