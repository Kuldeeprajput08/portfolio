import Navbar from "@/components/navigation/Navbar";
import Interactions from "@/components/navigation/Interactions";
import ResumeModal from "@/components/navigation/ResumeModal";
import Lightbox from "@/components/navigation/Lightbox";
import Hero from "@/components/hero/Hero";
import Sections from "@/components/sections/Sections";

export default function Page() {
  return (
    <>
      <Interactions />
      <ResumeModal />
      <Lightbox />
      <Navbar />
      <main>
        <Hero />
        <Sections />
      </main>
    </>
  );
}
