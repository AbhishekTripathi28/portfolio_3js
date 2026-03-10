import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Particles } from "./Particles";

function HeroParallaxBackground() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { damping: 50 });
  const mountain1Y = useTransform(x, [0, 0.2], ["0%", "10%"]);
    const planetsX = useTransform(x, [0, 0.5], ["0%", "-100%"]);
    const mountain2Y = useTransform(x, [0, 0.05], ["0%", "100%"]);
  const scale = useTransform(x, [0, 1], [1, 1.2]);

  return (
    <section className="fixed bottom-0 left-0 right-0 w-full -z-10">
      <div className="h-screen overflow-y-hidden">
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
        {/* Mountain Layer 3 */}
        {/* <motion.div
          className="absolute inset-0 -z-40"
          style={{
            backgroundImage: "url(/assets/mountain-3.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain3Y,
          }}
        /> */}
        {/* Planets */}
        {/* <motion.div
          className="absolute inset-0 -z-30"
          style={{
            backgroundImage: "url(/assets/planets.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            x: planetsX,
          }}
        /> */}
        {/* Mountain Layer 2 */}
        <motion.div
          className="absolute inset-0 -z-20"
          style={{
            backgroundImage: "url(/assets/mountain-2.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain2Y,
          }}
        />
        {/* Mountaine Layer 1 */}
        <motion.div
          className="absolute inset-0 -z-20"
          style={{
            backgroundImage: "url(/assets/mountain-1.png)",
            backgroundPosition: "bottom",
            backgroundSize: "cover",
            y: mountain1Y,
            scale: scale,
          }}
        />
      </div>
    </section>
  );
}

export default HeroParallaxBackground;
