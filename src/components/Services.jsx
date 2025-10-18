import React from "react";
import { motion } from "framer-motion";

import webImg from "../assets/web.avif";
import uiuxImg from "../assets/ui.avif";
import appsImg from "../assets/app.avif";
import marketingImg from "../assets/market.avif";
import cloudImg from "../assets/cloud.avif";

const services = [
  {
    id: "01",
    defaultText: "Web Dev",
    expandedTitle: "Web Development",
    image: webImg,
    stack: ["React", "Next.js", "Node.js", "MongoDB"],
    description:
      "We build responsive and scalable web applications using modern technologies.",
  },
  {
    id: "02",
    defaultText: "UI/UX",
    expandedTitle: "UI/UX Design",
    image: uiuxImg,
    stack: ["Figma", "Adobe XD", "Tailwind", "Framer Motion"],
    description:
      "Designing intuitive and visually appealing user interfaces for web and mobile apps.",
  },
  {
    id: "03",
    defaultText: "Apps",
    expandedTitle: "Mobile Apps",
    image: appsImg,
    stack: ["React Native", "Flutter", "Swift", "Kotlin"],
    description:
      "Creating high-performance mobile applications for both Android and iOS platforms.",
  },
  {
    id: "04",
    defaultText: "Marketing",
    expandedTitle: "SEO & Marketing",
    image: marketingImg,
    stack: ["SEO", "Google Ads", "Analytics", "Content"],
    description:
      "Optimizing websites and campaigns to reach the right audience effectively.",
  },
  {
    id: "05",
    defaultText: "Cloud",
    expandedTitle: "Cloud Solutions",
    image: cloudImg,
    stack: ["AWS", "Azure", "Docker", "Kubernetes"],
    description:
      "Deploying scalable and secure cloud infrastructures for businesses.",
  },
];

function Services() {
  return (
    <section className="bg-black text-neutral-300">
      <div className="flex flex-col md:flex-row justify-between mb-16">
        <span className="text-lg mb-4 md:mb-0">Our Services</span>
        <h1 className="text-5xl md:text-7xl font-bold uppercase w-full md:w-1/2">
          Our Top-notch Services
        </h1>
      </div>

      <div>
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            className="relative border-t border-b border-white/20 cursor-pointer overflow-hidden group"
            initial={{ height: 100 }}
            whileHover="hover"
            variants={{ hover: { height: 400 } }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            {/* Left Number + Default Text */}
            <div className="flex justify-between items-center p-12 relative z-10">
              <motion.h2
                className="text-4xl text-neutral-500 tracking-tighter"
                initial={{ scale: 0.9 }}
                variants={{ hover: { scale: 2.2 } }}
                transition={{ duration: 0.4 }}
              >
                {service.id}
                <span className="text-orange-700">.</span>
              </motion.h2>

              <motion.h1
                className="text-3xl md:text-4xl text-neutral-300"
                initial={{ opacity: 1 }}
                variants={{ hover: { opacity: 0 } }}
                transition={{ duration: 0.3 }}
              >
                {service.defaultText}
              </motion.h1>
            </div>

            {/* Expanded Content */}
            <motion.div
              className="absolute inset-0 flex flex-col md:flex-row items-center justify-center md:justify-between px-28 pb-10 bg-neutral-400/20 opacity-0"
              initial={{ opacity: 0 }}
              variants={{ hover: { opacity: 1 } }}
              transition={{ duration: 0.5 }}
            >
              {/* Image with right-side zoom */}
              <motion.div
                className="relative overflow-hidden rounded-2xl border border-white/20 shadow-lg ml-96"
                initial={{ opacity: 0, scale: 0.7 }}
                variants={{
                  hover: {
                    opacity: 1,
                    scale: 1.7,
                    transformOrigin: "10% right", // tilt zoom slightly right
                  },
                }}
                transition={{ duration: 0.7, ease: "easeInOut" }}
              >
                <motion.img
                  src={service.image}
                  alt={service.expandedTitle}
                  className="w-64 h-44 object-cover"
                />
              </motion.div>

              {/* Right Content */}
              <div className="flex flex-col items-start mt-6 md:mt-0 md:ml-8">
                <h3 className="text-5xl font-semibold mb-2 text-neutral-300">
                  {service.expandedTitle}
                </h3>
                <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {service.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full border border-white/20 text-sm text-neutral-500"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Services;
