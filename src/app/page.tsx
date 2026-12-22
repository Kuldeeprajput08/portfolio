import Navbar from "@/components/navigation/Navbar";
import Interactions from "@/components/navigation/Interactions";
import ResumeModal from "@/components/navigation/ResumeModal";
import Lightbox from "@/components/navigation/Lightbox";
import LiquidMetalBg from "@/components/hero/LiquidMetalBg";
import Hero from "@/components/hero/Hero";
import Sections from "@/components/sections/Sections";

export default function Page() {
  return (
    <>
      <LiquidMetalBg />
      <Interactions />
      <ResumeModal />
      <Lightbox />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Sections />
      </main>
    </>
  );
}
