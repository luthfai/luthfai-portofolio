import Experience from "@/sections/experience";
import Hero from "@/sections/hero";
import Projects from "@/sections/project";
import Publications from "@/sections/publications";
import Footer from "@/sections/footer";
import EpochScroll from "@/components/EpochScroll";
import CustomCursor from "@/components/CustomCursor"; // Import the cursor

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between px-6 pt-24 pb-12 md:px-24">
      
      {/* Global UI Elements */}
      <CustomCursor />
      <EpochScroll />

      <div className="w-full max-w-5xl space-y-32">
        <Hero />
        <Experience />
        <Projects />
        <Publications />
        <Footer />
      </div>
    </main>
  );
}