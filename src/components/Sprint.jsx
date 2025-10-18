import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Example images (replace with your own)
import sprint1 from "../assets/object.avif";
import sprint2 from "../assets/object2.avif";
import sprint3 from "../assets/object3.avif";

gsap.registerPlugin(ScrollTrigger);

function Sprint() {
  const cardsRef = useRef([]);

  const sprintSteps = [
    {
      img: sprint1,
      title: "Brand Discovery",
      desc: "We start by understanding your business, values, and vision. This helps us set the foundation for your brand’s unique identity."
    },
    {
      img: sprint2,
      title: "Design & Voice",
      desc: "Next, we shape your visual style and tone of voice. From logos to typography, we create a consistent brand image."
    },
    {
      img: sprint3,
      title: "Strategy & Launch",
      desc: "Finally, we align your strategy and messaging. By the end of 20 days, you’ll have a sharpened brand ready for impact."
    }
  ];

  useEffect(() => {
    if (window.innerWidth >= 768) {
      cardsRef.current.forEach((card) => {
        if (!card) return;
        gsap.fromTo(
          card,
          { y: 100, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }
  }, []);

  return (
    <section className="relative px-6 sm:px-8 py-20 md:py-28 text-white min-h-screen bg-black">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between mb-16">
        <span className="text-lg mb-4 md:mb-0">Creative Sprint</span>
        <h1 className="text-5xl md:text-7xl font-bold uppercase w-full md:w-1/2">
          Creative Sprint
        </h1>
      </div>

      {/* Content grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Left sticky text */}
        <div className="self-start md:sticky md:top-28">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Your Brand, Sharpened in 20 Days
          </h2>
          <p className="text-gray-300 text-lg mb-4">
            An intensive workshop designed to quickly shape your brand’s
            voice, style, and strategy. Through a focused 20-day process,
            we build a brand identity that’s both powerful and practical.
          </p>
          <p className="text-gray-400">
            Whether you’re launching or rebranding, this sprint ensures
            clarity, creativity, and consistency for your brand.
          </p>
        </div>

        {/* Right animated cards */}
        <div className="flex flex-col gap-8">
          {sprintSteps.map((step, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-gradient-to-b from-violet-900 via-zinc-900 to-zinc-950 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300"
            >
              <img
                src={step.img}
                alt={step.title}
                className="w-full h-72 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-300 text-lg">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Sprint;
