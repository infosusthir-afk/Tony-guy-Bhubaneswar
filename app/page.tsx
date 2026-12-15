import Hero from "@/components/home/Hero";
import BrandIntro from "@/components/home/BrandIntro";
import ServicesPreview from "@/components/home/ServicesPreview";
import EditorialGallery from "@/components/home/EditorialGallery";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import AppointmentCTA from "@/components/home/AppointmentCTA";
import ChakraSpaPreview from "@/components/home/ChakraSpaPreview";
import GoogleReviews from "@/components/home/GoogleReviews";
import InstagramSection from "@/components/home/InstagramSection";
import InquirySection from "@/components/home/InquirySection";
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
        <InstagramSection />
        <GoogleReviews />
        <WhyChooseUs />
        <InquirySection />
        <AppointmentCTA />
      </ScrollAnimations>
    </>
  );
}
