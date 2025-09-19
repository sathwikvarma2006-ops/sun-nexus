import React from "react";
import { motion } from "framer-motion";
import { FaBrain, FaGlobe, FaMicrochip, FaRobot, FaChartBar } from "react-icons/fa";
import { Link } from "react-router-dom";

const services = [
  { icon: <FaBrain />, title: "AI & Machine Learning", description: "Predictive models, deep learning, NLP & more." },
  { icon: <FaGlobe />, title: "Web & App Development", description: "Full-stack websites & mobile apps." },
  { icon: <FaMicrochip />, title: "IoT & Embedded Systems", description: "Smart automation, sensor integration & edge computing." },
  { icon: <FaRobot />, title: "Computer Vision & Robotics", description: "Image processing, object detection & real-time automation." },
  { icon: <FaChartBar />, title: "Data Science & Analytics", description: "Insightful analytics, dashboards & business intelligence." },
];

const NeedAProject = () => {
  return (
    <div className="flex justify-center items-center w-full mb-16 pb-0"> {/* Added pb-0 */}
     <div className="relative h-auto max-w-[1200px] w-full rounded-3xl py-10 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-950 text-white overflow-hidden">
     {/* Replace min-h-screen with h-auto */}
        {/* Header Section */}
        <motion.div
          className="text-center max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <h1 className="text-5xl pb-2 font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
            Need a Project? Let's Build Something Amazing!
          </h1>
          <p className="mt-4 text-gray-300 text-lg">
            Turn your ideas into reality with <span className="text-yellow-400 font-semibold">Sun Nexus Solutions</span>.
            Whether it's AI, IoT, automation, or web apps, we've got you covered!
          </p>
        </motion.div>

        {/* Services Section */}
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl border border-white/10 relative group transition-all duration-300 hover:scale-105 hover:border-yellow-400"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
            >
              <div className="text-yellow-400 text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold">{service.title}</h3>
              <p className="text-gray-300 mt-2">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Project Process Timeline */}
        <motion.div
          className="mt-16 max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-3xl font-bold text-yellow-400 mb-6">How It Works?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Share your idea or problem statement.",
              "We analyze feasibility & provide a project plan.",
              "Development with regular updates & feedback.",
              "Project completion with deployment & documentation.",
            ].map((step, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-md text-center text-gray-300 border border-gray-700 transition-all duration-300 hover:border-yellow-400 hover:scale-105"
                whileHover={{ scale: 1.05 }}
              >
                <h3 className="text-xl font-bold text-yellow-400">Step {index + 1}</h3>
                <p className="mt-2">{step}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Link
            to="/get-in-touch"
            className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-full shadow-lg transition-all duration-300 hover:shadow-yellow-500/50 hover:scale-105"
          >
            Request a Project
          </Link>
        </div>
      </div>
    </div >
  );
};

export default NeedAProject;
