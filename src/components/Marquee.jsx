import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";
import icon4 from "../assets/icon4.png";
import icon5 from "../assets/icon5.png";
import icon6 from "../assets/icon6.png";
import icon7 from "../assets/icon7.png";
import icon8 from "../assets/icon8.png";
import icon9 from "../assets/icon9.png";
import icon10 from "../assets/icon10.png";
import icon11 from "../assets/icon11.png";
import icon12 from "../assets/icon12.png";
import icon13 from "../assets/icon13.png";
import icon14 from "../assets/icon14.png";
import icon15 from "../assets/icon15.png";
import icon16 from "../assets/icon16.png";
import icon17 from "../assets/icon17.png";
import icon18 from "../assets/icon18.png";

const icons = [
  icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9,
  icon10, icon11, icon12, icon13, icon14, icon15, icon16, icon17, icon18
];

const MarqueeSlider = () => {
  const rowRef = useRef(null);

  useEffect(() => {
    if (!rowRef.current) return;

    const inner = rowRef.current.querySelector(".inner");
    const totalWidth = inner.scrollWidth / 2;

    gsap.to(inner, {
      x: -totalWidth, // move left
      duration: 40,
      ease: "linear",
      repeat: -1,
      modifiers: {
        x: (x) => {
          const val = parseFloat(x);
          return (val % totalWidth) + "px";
        },
      },
    });
  }, []);

  return (
    <div
      ref={rowRef}
      style={{
        overflow: "hidden",
        width: "100%",
        position: "relative",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    >
      <div className="inner" style={{ display: "flex", gap: "2rem" }}>
        {icons.concat(icons).map((icon, i) => (
          <img
            key={i}
            src={icon}
            alt={`icon-${i}`}
            style={{ width: "80px", height: "80px" }}
          />
        ))}
      </div>
    </div>
  );
};

export default MarqueeSlider;
