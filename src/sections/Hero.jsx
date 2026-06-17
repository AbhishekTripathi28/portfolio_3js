import React, { Suspense } from "react";
import HeroText from "../components/HeroText";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import Loader from "../components/Loader";
import { AnimatedAstronaut } from "../components/Astronaut";

function Hero() {
  const isMobile = useMediaQuery({ maxWidth: 853 });

  return (
    <section
      id="home"
      className="flex justify-center items-start md:justify-start md:items-start min-h-screen overflow-hidden c-space"
    >
      <div className="grid grid-rows-2">
        <HeroText />
        <div className="h-full w-full z-10"></div>
      </div>

      <div>
        <figure className="w-[100vw] h-[100vh] absolute inset-0">
          <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
            <Suspense fallback={<Loader />}>

              {/* ── Lighting: essential for this model to be visible ── */}
              <ambientLight intensity={2} />
              <directionalLight position={[5, 5, 5]} intensity={3} castShadow />
              <pointLight position={[-4, 3, 3]} intensity={2} color="#88ccff" />
              <pointLight position={[4, -2, 4]} intensity={1.5} color="#ffffff" />
              <hemisphereLight skyColor="#ffffff" groundColor="#333333" intensity={1} />

              <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
                <AnimatedAstronaut
                  scale={isMobile ? 0.9 : 1.5}
                  position={isMobile ? [0.5, -2.5, -1] : [2.8, -2.2, -1]}
                />
              </Float>

              <Rig />
            </Suspense>
          </Canvas>
        </figure>
      </div>
    </section>
  );
}

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, state.mouse.y / 10, 5],
      0.5,
      delta
    );
  });
}

export default Hero;