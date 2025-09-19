import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { projectsData } from "../Projects/data/projectsData";
import { motion } from "framer-motion";

const ProjectCarousel = () => {
  return (
    <div className="w-11/12 max-w-4xl mb-[25px] mx-auto h-[550px] bg-gray-200 relative border-8 border-gray-300 rounded-lg shadow-lg overflow-hidden">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 3000 }}
        loop
        className="w-full h-full"
      >
        {projectsData.map((project) => (
          <SwiperSlide key={project.id} className="flex items-center justify-center relative">
            {/* Image with motion effect */}
            <motion.img 
              src={project.image} 
              alt={project.name} 
              className="w-full h-full object-cover rounded-lg"
              initial={{ scale: 1.05, opacity: 0.8 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            />
            
            {/* Overlay Text */}
            <motion.div 
              className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center text-white p-4 rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <motion.h2 
                className="text-2xl font-bold text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                {project.name}
              </motion.h2>
              <motion.p 
                className="mt-2 text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                {project.tagline}
              </motion.p>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default ProjectCarousel;