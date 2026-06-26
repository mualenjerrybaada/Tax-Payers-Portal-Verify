import { HeroSection } from "@/components/home/hero-section";
import { HowItWorks } from "@/components/home/how-it-works";
import { StatusCards } from "@/components/home/status-cards";

export default function Home() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <StatusCards />
    </>
  );
}
