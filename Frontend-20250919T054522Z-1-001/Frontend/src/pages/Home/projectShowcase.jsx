import React from "react";
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';
import ProjectCarousel from "./ProjectCarousel";

const ProjectShowcase = () => {
  return (
    <motion.div
      className="max-w-[1200px] mx-auto text-center py-10 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <Link to="/projects" >
      <h2 className="text-6xl font-extrabold text-gray-900 mb-8">
        Our <span className="text-yellow-400">Projects</span>
      </h2>
      </Link>
      <ProjectCarousel/>
      {/* Book-style layout (3 projects per side) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Page */}
        <div className="space-y-8">
          <ProjectCard 
            title="Smart Attendance System" 
            icon=""
            description="AI-powered face recognition system automating attendance tracking with accuracy."
            link="/projects/smart-attendance"
          />
          <ProjectCard 
            title="Automatic Timetable Maker" 
            icon=""
            description="An intelligent scheduling tool that balances faculty, students, and resources efficiently."
            link="/projects/timetable-maker"
          />
        </div>

        {/* Right Page */}
        <div className="space-y-8">
          <ProjectCard 
            title="Smart Traffic Management using IoT" 
            icon=""
            description="AI and IoT-based system optimizing urban traffic flow for efficiency and reduced congestion."
            link="/projects/traffic-management"
          />
          <ProjectCard 
            title="Speech Translation System" 
            icon=""
            description="AI-powered system enabling seamless multilingual communication in real-time."
            link="/projects/speech-translation"
          />
          
        </div>
      </div>
    </motion.div>
  );
};

// Reusable Project Card Component with Animation
const ProjectCard = ({ title, icon, description, link }) => {
  return (
    <motion.div
      className="bg-gray-200 p-6 rounded-lg shadow-md h-[225px] flex flex-col justify-between"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div>
        <h3 className="text-2xl font-bold text-gray-900 flex items-center justify-center">
          {icon} {title}
        </h3>
        <p className="text-gray-700 mt-2">{description}</p>
      </div>
      <div className="flex justify-center mt-4 mb-2">
        <a 
          href={link} 
          className="px-4 py-2 text-white bg-yellow-500 rounded-full flex items-center gap-2 
                     hover:bg-yellow-600 transition duration-300"
        >
          Explore 
        </a>
      </div>
    </motion.div>
  );
};

export default ProjectShowcase;
