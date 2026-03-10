import { useRef } from "react";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experiences from "./sections/Experiences";
import Footer from "./sections/Footer";
import Hero from "./sections/Hero";
import Navbar from "./sections/Navbar";
import Projects from "./sections/Projects";
import { useStarfield } from "./hooks/useStarfield";
import { useScrollReveal } from "./hooks/useScrollReveal";
import ParallaxBackground from "./components/ParallaxBackground";
import HeroParallaxBackground from "./components/HeroParallaxBackground";

function App() {
  const canvasRef = useRef(null);

  // Three.js parallax starfield
  useStarfield(canvasRef);

  // IntersectionObserver scroll reveals
  useScrollReveal();
  return (
    <>
      <section>
        <div className="relative">
          {/* Three.js canvas — fixed full screen */}
          <canvas
            ref={canvasRef}
            className="fixed inset-0 -z-50 pointer-events-none"
          />

          {/* Nebula glows */}
          {/* <div
            className="fixed rounded-full pointer-events-none z-0"
            style={{
              width: "60vw",
              height: "60vw",
              top: "-20vw",
              left: "-10vw",
              background:
                "radial-gradient(circle, rgba(100,60,200,0.13) 0%, transparent 70%)",
              filter: "blur(120px)",
              animation: "drift 24s ease-in-out infinite",
            }}
          /> */}
          {/* <div
            className="fixed rounded-full pointer-events-none z-0"
            style={{
              width: "40vw",
              height: "40vw",
              bottom: "-10vw",
              right: "0",
              background:
                "radial-gradient(circle, rgba(30,90,180,0.1) 0%, transparent 70%)",
              filter: "blur(120px)",
              animation: "drift 30s ease-in-out infinite reverse",
            }}
          /> */}

         <HeroParallaxBackground/>

          <div className=" z-10">
            <Navbar />
            <Hero />
            <About />
            <Experiences />
            <Projects />
            <Contact />
            <Footer />
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
