import React from "react";
import { motion } from "framer-motion";
import { FaBullseye, FaHandshake, FaGraduationCap } from "react-icons/fa";

const WhyUs = () => {
  return (
    <motion.div
      className="max-w-[1200px] mx-auto text-center py-12 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
        Why <span className="text-yellow-400">Nexus Solutions?</span>
      </h2>

      <p className="text-lg text-gray-700 mb-12">
        At Nexus Solutions, we are more than just a tech club—we are a dynamic community of 
        innovators, problem-solvers, and creators. Here’s why you should collaborate with us:
      </p>

      {/* Three-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard
          icon={<FaBullseye className="text-yellow-400 text-3xl mr-2" />}
          title="Cutting-Edge Research"
          description="We push the boundaries of AI, IoT, and Software Development, bridging the gap between academia and industry."
          details=" AI, IoT & Software Development |  Research-backed solutions"
        />
        <FeatureCard
          icon={<FaHandshake className="text-blue-500 text-3xl mr-2" />}
          title="Open for Collaborations"
          description="We partner with startups, industry experts, and academia to build impactful projects and explore new ideas."
          details=" Industry & academic partnerships |  Joint problem-solving"
        />
        <FeatureCard
          icon={<FaGraduationCap className="text-green-500 text-3xl pb-2" />}
          title="Student-Driven Innovation"
          description="We empower students through hackathons, workshops, and real-world projects, building technical and leadership skills."
          details=" Hackathons & projects |  Hands-on learning & skill development"
        />
      </div>
    </motion.div>
  );
};

// Reusable Feature Card Component
const FeatureCard = ({ icon, title, description, details }) => {
  return (
    <motion.div
      className="bg-gray-200 p-6 rounded-lg shadow-md h-[250px] flex flex-col justify-between text-center"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <h3 className="text-2xl font-bold text-gray-900 mb-1 flex items-center justify-center">
        {icon} {title}
      </h3>
      <p className="text-gray-700 mt-2 ">{description}</p>
      <p className="text-gray-600 text-sm mt-2">{details}</p>
    </motion.div>
  );
};

export default WhyUs;
