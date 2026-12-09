import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/lib/ThemeContext";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";

function App() {
  return (
    <ThemeProvider>
      {/* "user" = honour prefers-reduced-motion for every Framer animation */}
      <MotionConfig reducedMotion="user">
        <Navbar />
        <main className="bg-background text-foreground min-h-screen overflow-x-hidden">
          <Hero />
          <About />
          <Services />
          <Process />
          <Skills />
          <Projects />
          <Journey />
          <Contact />
        </main>
        <Footer />
        {/* Film grain over the whole page */}
        <div className="grain" aria-hidden="true" />
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
