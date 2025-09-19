import React from "react";
import { motion } from "framer-motion";

const AboutHome = () => {
  return (
    <motion.div
      className="max-w-[1200px] mx-auto text-center py-12 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, ease: "easeOut" }}
      viewport={{ once: true }} // Ensures animation happens only once
    >
      <h2 className="text-4xl font-extrabold text-gray-900">
        About <span className="text-yellow-400">Nexus Solutions</span>
      </h2>

      <p className="text-lg text-gray-700 mt-4">
        <span className="text-[#f39c12] font-bold">Nexus Solutions</span> is a student-driven tech club committed to transforming
        bold ideas into reality.
        We specialize in <strong>Artificial Intelligence</strong>,
        <strong> Software Development </strong> and 
        <strong> IoT</strong>, 
        building innovative solutions that bridge the gap between academia and industry.
      </p>

      <p className="text-lg text-gray-700 mt-2">
        Our team thrives on <span className="text-[#f39c12] font-bold">collaboration</span> and
        <span className="text-[#f39c12] font-bold"> hands-on learning</span>.
        By working on <span className="text-[#4eabeae1] font-bold">real-world projects</span>,
        we sharpen our technical skills, solve complex problems,
        and contribute to the ever-evolving tech landscape.
      </p>

      <p className="text-lg text-gray-700 mt-2">
        <span className="font-bold">Join us on our journey of innovation and
          be part of something extraordinary!</span>
      </p>

      {/* Subtle Learn More Button */}
      <div className="mt-6">
        <a
          href="/about-us"
          className="px-5 py-2 border border-yellow-400 text-yellow-400 font-medium rounded-lg 
                     hover:bg-yellow-400 hover:text-black transition duration-300"
        >
          Learn More
        </a>
      </div>
    </motion.div>
  );
};

export default AboutHome;
