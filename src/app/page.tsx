import HomeShell from "@/components/ui/HomeShell";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <HomeShell>
      <Navbar />
      <main id="main" tabIndex={-1} style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh" }}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </HomeShell>
  );
}
