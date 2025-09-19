import React from "react";
import { motion } from "framer-motion";
import { FaUserPlus } from 'react-icons/fa';
import { FaGraduationCap, FaRocket, FaUsers, FaCertificate, FaLightbulb, FaCode, FaCloud, FaChartBar, FaPaintBrush, FaPython, FaCalendarAlt, FaLaptopCode } from "react-icons/fa";
import { Link } from "react-router-dom";

const programs = [
  {
    icon: <FaGraduationCap />,
    title: "Internships & Certifications",
    description: "Gain hands-on experience in AI, Web Dev, IoT, and more. Receive a certification upon completion.",
    linkText: "📩 Apply Now",
  },
  {
    icon: <FaLightbulb />,
    title: "Project Collaborator",
    description: "Have a project idea? Work with us, access resources, and publish your work.",
    linkText: "📩 Join as a Collaborator",
  },
];

const skills = [
  { name: "AI & Machine Learning", icon: <FaRocket /> },
  { name: "Web & App Development", icon: <FaCode /> },
  { name: "IoT & Embedded Systems", icon: <FaUsers /> },
  { name: "Data Science & Analytics", icon: <FaChartBar /> },
  { name: "Cloud Computing & DevOps", icon: <FaCloud /> },
  { name: "UI/UX & Product Design", icon: <FaPaintBrush /> },
];

const internshipPlans = [
  {
    title: "Basic Python",
    level: "Beginner Level",
    description: "Covers fundamental Python programming, data structures, and an introduction to Linear Regression and Tkinter for GUI development.",
    icon: <FaPython />
  },
  {
    title: "Python with Machine Learning",
    level: "Intermediate Level",
    description: "Includes Supervised and Unsupervised Learning, feature engineering, and hands-on implementation of ML models.",
    icon: <FaLaptopCode />
  },
  {
    title: "Advanced AI with Python",
    level: "Expert Level",
    description: "Focuses on Computer Vision and Natural Language Processing (NLP), covering deep learning frameworks like TensorFlow and OpenCV.",
    icon: <FaRocket />
  }
];

const benefits = [
  "Work on real-world projects that enhance your technical expertise.",
  "Receive mentorship from experienced professionals.",
  "Gain a recognized internship certificate to boost your resume.",
  "Collaborate with peers and expand your network."
];

const GrowWithUs = () => {
  return (
    <div className="relative pt-[150px] px-6 bg-white text-gray-800 overflow-hidden">

      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-yellow-100 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-blue-50 opacity-70"></div>
      </div>

      {/* Page Header */}
      <motion.div
        className="text-center max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-yellow-500">
          Grow With Us – Learn, Innovate & Excel!
        </h1>
        <p className="mt-5 text-gray-700 text-lg">
          Step into the future with <span className="text-blue-600 font-semibold">Sun Nexus Solutions</span>! Whether you're a budding innovator or an aspiring tech leader, we provide the perfect platform to learn, build, and excel. Work on real-world projects, collaborate with like-minded peers, and gain hands-on experience in cutting-edge technologies. With expert mentorship and prestigious certifications, you’ll strengthen your portfolio and boost your career prospects. Join us today and turn your passion for technology into tangible success!
        </p>

      </motion.div>

      {/* Summer Internship Program Section - Integrated directly, not as a card */}
      <motion.div
        className="mt-24 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-4xl font-extrabold pb-[20px] text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-blue-400">
          🌟 Summer Internship Program 2025
        </h2>
        <p className="text-gray-700 text-lg mt-4 text-center mb-12">
          Join Nexus Solutions' Summer Internship Program this June, designed for 1st, 2nd, and 3rd-year students eager to gain real-world experience. This program focuses on Python programming and its applications in Machine Learning, Computer Vision, and Natural Language Processing.
        </p>

        {/* Internship Details */}
        <div className="flex flex-col md:flex-row gap-8 mb-12">
          {/* Certificate Preview */}
          <motion.div
            className="flex-1 flex flex-col"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="relative bg-white rounded-xl shadow-lg overflow-hidden mb-4">
              <img
                src="certificate.jpg"
                alt="Sample Certificate"
                className="w-full h-auto rounded-xl"
              />
              <motion.div
                className="absolute top-4 right-4 bg-yellow-400 text-sm font-semibold text-gray-800 px-4 py-2 rounded-full shadow-md"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
              >
                🏆 Verified
              </motion.div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="text-gray-700 text-center">
                <span className="text-blue-600 font-semibold">This official certificate</span> will be awarded to you upon successful completion of the internship program. The certificate is recognized by industry professionals and includes verification features to validate its authenticity.
              </p>
            </div>
          </motion.div>

          {/* Internship Timeline and Benefits */}
          <div className="flex-1 space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-600 mb-4 flex items-center">
                <span className="text-red-500 mr-2"></span>Internship Timeline
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <span className="text-yellow-500 text-xl">📅</span>
                  <p className="font-semibold">Starts: June 2025</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-yellow-500 text-xl">💻</span>
                  <p className="font-semibold">Mode: Online</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-yellow-500 text-xl">🏆</span>
                  <p className="font-semibold">Certification: Provided upon successful completion</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-blue-600 mb-4 flex items-center">
                <span className="text-yellow-500 mr-2"></span> Why Join?
              </h3>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-green-500 font-bold mr-2 mt-1">-</span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <motion.div className="flex justify-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/internship"
              className="inline-block font-semibold px-8 py-4 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-all shadow-lg"
            >
              Apply for Summer Internship
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Internship Plans Section */}
      <motion.div
        className="mt-24 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <h2 className="text-3xl font-bold text-blue-600 mb-8 text-center">🎯 Internship Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {internshipPlans.map((plan, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg text-left border border-gray-200 transition-all duration-300"
              whileHover={{ y: -8, boxShadow: "0px 10px 25px rgba(0, 0, 0, 0.1)" }}
            >
              <div className="flex justify-between items-center mb-4">
                <div className="text-4xl text-blue-500">{plan.icon}</div>
                <div className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                  {plan.level}
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{plan.title}</h3>
              <p className="text-gray-600">{plan.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skills Section */}
      <motion.div
        className="mt-24 max-w-5xl mx-auto text-center pb-16"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
      >
        <h2 className="text-3xl font-bold text-blue-600 mb-8">What Skills Can You Learn?</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md text-center text-gray-700 border border-gray-100 transition-all duration-300"
              whileHover={{ y: -8, boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)" }}
            >
              <div className={`text-4xl mb-4 ${index % 2 === 0 ? "text-blue-500" : "text-yellow-500"}`}>{skill.icon}</div>
              <h3 className="text-xl font-bold">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </motion.div>
      {/* Join Us Section */}
      <div className="my-20 grid place-items-center max-w-4xl mx-auto">
        <motion.div
          className="bg-gradient-to-br from-blue-50 to-indigo-50 backdrop-blur-lg p-10 md:p-16 rounded-3xl shadow-2xl border border-blue-100 transition-all duration-500"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            delay: 0.2
          }}
          whileHover={{
            boxShadow: "0 25px 50px -12px rgba(59, 130, 246, 0.25)",
            y: -5
          }}
        >
          {/* Top Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-blue-400 rounded-full opacity-20 blur-xl"></div>
          <div className="absolute -bottom-8 -right-8 w-16 h-16 bg-indigo-500 rounded-full opacity-20 blur-xl"></div>

          {/* Icon with animation */}
          <motion.div
            className="text-blue-500 text-7xl mb-8 flex justify-center"
            initial={{ rotateY: 0 }}
            animate={{ rotateY: 360 }}
            transition={{ duration: 2.5, delay: 2.2 }}
          >
            <FaUserPlus />
          </motion.div>

          {/* Heading with gradient text */}
          <h3 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">Want to Join Us?</h3>

          {/* Subheading with improved readability */}
          <p className="text-gray-700 mt-6 text-center text-xl leading-relaxed max-w-lg mx-auto">
            Join Nexus Solutions today and embark on an exciting journey of learning, growth, and innovation. Apply now and start building your future with us!
          </p>

          {/* Enhanced Apply Now Button */}
          <motion.div
            className="flex justify-center mt-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.a
              href="https://docs.google.com/forms/d/e/1FAIpQLSeiJbxlt_l0onxf6_zwjXKaW1lGpuY8ovoDG_Qr4jFLddBRig/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-4 px-10 rounded-full text-lg shadow-lg flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <span>Apply Now</span>
              <motion.span
                initial={{ x: -5, opacity: 0.8 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ repeat: Infinity, repeatType: "mirror", duration: 1 }}
              >
                →
              </motion.span>
              {/* Button shine effect */}
              <span className="absolute top-0 left-0 w-full h-full bg-white opacity-20 transform -skew-x-12 translate-x-full group-hover:translate-x-[-180%] transition-transform duration-1000"></span>
            </motion.a>
          </motion.div>

          
        </motion.div>
      </div>
    </div>
  );
};

export default GrowWithUs;