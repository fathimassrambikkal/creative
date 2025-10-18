import React, { useEffect, useRef, useState } from "react";
import videoAbout from "../assets/about.mp4";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Marquee from "../components/Marquee";

gsap.registerPlugin(ScrollTrigger);

// CountUp component
function CountUp({ end, duration = 2000, startCounting }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;
    let start = 0;
    const incrementTime = Math.abs(Math.floor(duration / end));

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [end, duration, startCounting]);

  return <>{count}</>;
}

function About() {
  const stats = [
    { value: 35, text: "Conversion Rate" },
    { value: 83, text: "Speed Increase" },
    { value: 30, text: "Bounce Rate" },
  ];

  const paraRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (paraRef.current) {
      const letters = paraRef.current.textContent.split("");
      paraRef.current.innerHTML = letters
        .map(
          (char) =>
            `<span style="color:#18181b; display:inline-block">${
              char === " " ? "&nbsp;" : char
            }</span>`
        )
        .join("");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 80%",
          end: "bottom 60%",
          scrub: true,
          onLeave: () => setStartCount(true),
        },
      });

      tl.to(paraRef.current.querySelectorAll("span"), {
        color: "#ffffff",
        stagger: 0.03,
        duration: 1,
        ease: "none",
      });
    }
  }, []);

  return (
    <section className="relative px-6 md:px-12 py-20 md:py-40 text-white min-h-screen bg-black">
      {/* Video + Text */}
      <div className="flex flex-col md:flex-row gap-40 mb-16 items-start">
        {/* Left Video */}
        <div className="w-full md:w-1/3">
          <video
            autoPlay
            muted
            loop
            className="w-full h-full max-h-[500px] rounded-2xl shadow-lg object-cover"
            src={videoAbout}
          />
        </div>

        {/* Right Text - visible only on lg+ */}
        <div className="w-full md:w-1/2 flex flex-col gap-6 justify-start  lg:flex">
          <p
            ref={paraRef}
            className="text-lg md:text-3xl leading-loose font-semibold"
          >
            We don’t build dull websites. We craft high-performance digital engines.
            Every pixel and interaction is designed with purpose and performance.
            Average doesn’t cut it; we deliver beyond the standard.
            We partner with growth-driven businesses serious about scaling.
            If you’re ready to outpace competitors and drive revenue, we’ll get you there.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20">
            {stats.map((stat, idx) => (
              <div key={idx} className="space-y-4">
                <span className="text-4xl md:text-5xl font-bold text-blue-950 mb-2">
                  <CountUp end={stat.value} startCounting={startCount} />%
                </span>
                <p className="text-gray-400 font-semibold">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-14">
        <Marquee />
      </div>
    </section>
  );
}

export default About;
