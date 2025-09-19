import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { projectsData } from "./data/projectsData";
import NeedAProject from "./NeedAProject";

const Projects = () => {
  const [lightIntensity, setLightIntensity] = useState(0); // Start at 0
  const DEFAULT_INTENSITY = 0.4;
  const MAX_FLASH_INTENSITY = 0.5; // Adjusted max intensity

  useEffect(() => {
    // Initial flash effect with easing
    const startTime = Date.now();
    const flashDuration = 5000; // Total animation duration

    const animateFlash = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / flashDuration, 1);

      let currentIntensity;
      if (progress < 0.5) {
        // First half: Ease from 0 to max flash intensity
        const halfProgress = progress * 2;
        currentIntensity = halfProgress * MAX_FLASH_INTENSITY;
      } else {
        // Second half: Ease from max flash intensity to default intensity
        const halfProgress = (progress - 0.5) * 2;
        currentIntensity = MAX_FLASH_INTENSITY * (1 - halfProgress) + DEFAULT_INTENSITY * halfProgress;
      }
      
      setLightIntensity(currentIntensity);

      if (progress < 1) {
        requestAnimationFrame(animateFlash);
      }
    };

    // Start the flash animation
    requestAnimationFrame(animateFlash);

    // Scroll-based intensity adjustment
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const intensity = Math.max(0, DEFAULT_INTENSITY - scrollY / 400);
      setLightIntensity(intensity);
    };

    window.addEventListener("scroll", handleScroll);

    // Cleanup event listener
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="relative bg-gradient-to-b from-black via-gray-800 to-black min-h-screen pt-[200px] text-white">
      {/* Lamp Effect with Flash */}
      <div
        className="absolute top-[80px] left-1/2 transform -translate-x-1/2 w-[700px] h-[720px] rounded-full blur-2xl transition-opacity duration-5000"
        style={{
          background: `radial-gradient(circle, rgba(255,255,255,${lightIntensity}) 0%, rgba(0,0,0,0) 90%)`,
          opacity: lightIntensity,
        }}
      ></div>

      {/* Rest of the component remains the same */}
      <h1 className="text-[100px] py-[100px] font-extrabold text-center mb-12 bg-gradient-to-r from-yellow-400 to-blue-500 text-transparent bg-clip-text">
        Our Projects
      </h1>

      <motion.div
        className="flex flex-wrap justify-center gap-10 px-4 "
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {projectsData.map((project) => (
          <motion.div
            key={project.id}
            className="relative bg-gray-900 text-white p-6 rounded-lg shadow-lg w-full sm:w-[45%] md:w-[30%] transition-transform hover:scale-105"
            whileHover={{ scale: 1.06 }}
          >
            <div className="text-4xl">{project.icon}</div>
            <h3 className="text-xl font-semibold mt-4">{project.name}</h3>
            <p className="text-sm text-gray-400">{project.tagline}</p>
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-40 mt-4 object-cover rounded"
            />
            <p className="text-sm mt-4">{project.description}</p>
            <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
              View Details
            </button>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-16">
        <NeedAProject />
      </div>
    </div>
  );
};

export default Projects;