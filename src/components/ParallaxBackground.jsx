import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Particles } from "./Particles";

function ParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { damping: 50 });
  const planetsX = useTransform(x, [0, 0.5], ["0%", "-100%"]);
  const mountain2Y = useTransform(x, [0, 0.05], ["0%", "100%"]);
   const scale = useTransform(x, [0, 1], [1, 1.2]);

  return (
    <section className="absolute inset-0 bg-black/40">
      <div className="relative h-screen overflow-y-hidden overflow-x-hidden">
        {/* Background Sky */}
        {/* <div
          className="absolute inset-0 w-full h-screen -z-50"
          style={{
            backgroundImage: "url(/assets/sky.jpg)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
          }}
        /> */}
        {/* <div className="relative ">
          <Particles
            className="absolute inset-0  w-full h-screen -z-50"
            quantity={1000}
            ease={10}
            color={"#ffffff"}
            refresh
          />
        </div> */}

        {/* Planets */}
        <motion.div
          className="absolute inset-0 -z-20"
          style={{
            backgroundImage: "url(/assets/planets.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            x: planetsX,
            scale: scale,
          }}
        />
        {/* Mountain Layer 2 */}
        <motion.div
          className="absolute inset-0 -z-20"
          style={{
            backgroundImage: "url(/assets/mountain-2.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain2Y,
            scale: scale,
          }}
        />
      </div>
    </section>
  );
}

export default ParallaxBackground;
