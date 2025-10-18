import React from "react";
import { motion } from "framer-motion";
import Orb from "../ui/Orb";
import GradualBlur from '../ui/GradualBlur';

function Home() {
  const container = {
    hidden: { opacity: 1 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const child = {
    hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: "easeOut" } },
  };

  const text = "The Leading Web Design and Development Agency in  Bangalore";

  return (
    <header className="h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
      {/* Orb background */}
      <div className="absolute inset-0 flex justify-center items-center z-0">
        <Orb />
      </div>

      {/* Content */}
      <section className="relative z-10 max-w-xl md:max-w-3xl text-center px-8">
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          className="text-4xl md:text-6xl font-bold bg-clip-text text-white tracking-tight leading-snug flex flex-wrap justify-center"
        >
          {text.split("").map((char, i) => (
            <motion.span key={i} variants={child} className="inline-block">
              <span className="inline-block">{char === " " ? "\u00A0" : char}</span>
            </motion.span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: text.length * 0.05 + 0.2, duration: 1 }}
          className="text-sm md:text-lg mt-3 text-gray-400 font-medium max-w-xl mx-auto leading-snug"
        >
          Ranked among Bangalore’s top web development agencies,{" "}
          <span className="text-white font-semibold">Creative Nuts</span> specializes in creating
          high-quality, expertly built websites.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: text.length * 0.05 + 0.5, duration: 1 }}
          className="mt-5 flex justify-center gap-3"
        >
          <button className="px-5 py-2.5 rounded-xl text-white font-medium bg-transparent border border-white/20 shadow-md transition">
            Build my Website
          </button>
          <button className="px-5 py-2.5 rounded-xl text-white font-medium bg-transparent border border-white/20 shadow-md transition">
            Get an Estimate
          </button>
        </motion.div>
      </section>

    {/* Gradual Blur at the bottom of the header */}
<div className="absolute top-[90%] left-0 w-full h-24 pointer-events-none z-20">
  <GradualBlur
    target="next"       
    position="bottom"
    height="10rem"
    strength={8}
    divCount={5}
    curve="bezier"
    exponential={true}
    opacity={1}
    style={{ width: '100%', height: '100%' }}
  />
</div>
    </header>
    
  );
}

export default Home;
