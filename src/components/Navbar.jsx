import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/logo.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Shared classes for navbar (default vs open)
  const defaultNav =
    "bg-transparent backdrop-blur-md border border-white/20 rounded-xl";
  const openNav =
    "bg-black border border-white/20 rounded-2xl";

  return (
    <motion.nav
      initial={{ height: "64px" }} // default height
      animate={{
        height: isOpen ? "60vh" : "64px", // expand when open
      }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={`fixed top-8 left-10 md:left-20 w-5/6 text-gray-400 font-bold text-lg px-6 z-50 shadow-md flex flex-col transition-colors duration-300 overflow-hidden ${
        isOpen ? openNav : defaultNav
      }`}
    >
      {/* Top Row (logo + menu button + desktop nav) */}
      <div className="flex justify-between items-center py-2">
        {/* Logo */}
        <img src={logo} alt="logo" className="h-10 w-auto object-contain" />

        {/* Desktop Menu */}
        <ul className="hidden lg:flex space-x-6">
          <li><a href="#home" className="hover:text-white transition">Home</a></li>
          <li><a href="#about" className="hover:text-white transition">About</a></li>
          <li><a href="#services" className="hover:text-white transition">Services</a></li>
          <li><a href="#portfolio" className="hover:text-white transition">Portfolio</a></li>
          <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
        </ul>

        {/* Desktop Button */}
        <div className="hidden lg:block">
         <button
  className="relative w-fit inline-flex rounded-2xl 
    bg-[radial-gradient(circle_80px_at_80%_-10%,#ffffff,#181b1b)]
    cursor-pointer text-lg overflow-hidden p-[2px]"
>
  {/* Blob effect */}
  <span
    className="absolute left-0 bottom-0 w-[70px] h-full rounded-2xl 
    bg-[radial-gradient(circle_60px_at_0%_100%,#3fe9ff,#0000ff80,transparent)] 
    shadow-[-10px_10px_30px_#0051ff2d]"
  />
  {/* Inner text */}
  <span
    className="relative block px-6 py-2 rounded-xl text-white font-semibold 
    bg-[radial-gradient(circle_80px_at_80%_-50%,#777777,#0f1111)] 
    before:content-[''] before:absolute before:inset-0 before:rounded-xl 
    before:bg-[radial-gradient(circle_60px_at_0%_100%,#00e1ff1a,#0000ff11,transparent)] 
    before:-z-10"
  >
    Let's talk
  </span>
</button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-gray-400 hover:text-white transition"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Expanding Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-start pl-6 pt-6 space-y-4 lg:hidden"
          >
            <a href="#home" className="hover:text-white transition" onClick={() => setIsOpen(false)}>Home</a>
            <a href="#about" className="hover:text-white transition" onClick={() => setIsOpen(false)}>About</a>
            <a href="#services" className="hover:text-white transition" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#portfolio" className="hover:text-white transition" onClick={() => setIsOpen(false)}>Portfolio</a>
            <a href="#contact" className="hover:text-white transition" onClick={() => setIsOpen(false)}>Contact</a>
           <button
            onClick={() => setIsOpen(false)}
  className="relative w-fit inline-flex rounded-2xl 
    bg-[radial-gradient(circle_80px_at_80%_-10%,#ffffff,#181b1b)]
    cursor-pointer text-lg overflow-hidden p-[2px]"
>
  {/* Blob effect */}
  <span
    className="absolute left-0 bottom-0 w-[70px] h-full rounded-2xl 
    bg-[radial-gradient(circle_60px_at_0%_100%,#3fe9ff,#0000ff80,transparent)] 
    shadow-[-10px_10px_30px_#0051ff2d]"
  />
  {/* Inner text */}
  <span
    className="relative block px-6 py-2 rounded-xl text-white font-semibold 
    bg-[radial-gradient(circle_80px_at_80%_-50%,#777777,#0f1111)] 
    before:content-[''] before:absolute before:inset-0 before:rounded-xl 
    before:bg-[radial-gradient(circle_60px_at_0%_100%,#00e1ff1a,#0000ff11,transparent)] 
    before:-z-10"
  >
    Let's talk
  </span>
</button>
  </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

export default Navbar;
