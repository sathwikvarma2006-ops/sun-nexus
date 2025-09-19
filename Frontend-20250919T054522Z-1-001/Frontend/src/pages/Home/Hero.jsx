import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <div className="max-w-[1640px] mx-auto">
      <div className="relative w-full h-[700px] overflow-hidden">

        {/* Hero Image - Smooth Transition */}
        <motion.img 
          src="Hero.webp" 
          alt="curious" 
          className="w-full h-full object-cover" 
          initial={{ opacity: 0, scale: 1.1 }} 
          animate={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1, ease: "easeOut" }}
        />
        {/* <motion.video
          src="Hero.webm"
          alt="curious"
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        /> */}

        {/* Overlay Text */}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center bg-black/70 space-y-3">

          {/* Club Name - Fades in & moves up */}
          <motion.h1
            className="text-9xl font-extrabold text-white"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-yellow-500/80">Sun Nexus</span> Solutions
          </motion.h1>

          {/* Tagline - Appears after the Club Name */}
          <motion.h2
            className="bg-gradient-to-r from-blue-400 to-yellow-200 bg-clip-text text-transparent text-5xl font-semibold text-center px-4 py-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          >
            Ideas Engineered, Solutions Delivered.
          </motion.h2>

          {/* CTA Button - Bounces in */}
          <motion.div
            className="pt-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.2, duration: 0.5, ease: "easeOut" }}
          >
            <a
              href="/projects"
              className="px-6 py-3 bg-[rgb(241,237,107)] hover:bg-yellow-500 text-gray-800 font-bold text-lg rounded-lg shadow-lg transition duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              Explore Our Projects
            </a>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
