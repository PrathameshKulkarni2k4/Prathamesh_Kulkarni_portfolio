import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Work } from "@/components/sections/work";
import { Experience } from "@/components/sections/experience";
import { Stack } from "@/components/sections/stack";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-bg">
      <Navbar />
      <Hero />
      <Work />
      <Experience />
      <Stack />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
