import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();
  const isProjectsPage = location.pathname === "/projects";

  return (
    <motion.footer
      className="bg-gray-900 text-white py-10 px-6"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">

        {/* Contact Section */}
        <div className="w-full flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold text-yellow-400 mb-4">📩 Contact Us</h3>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaEnvelope /> sunnexussolutions@gmail.com
          </p>
          <a href="https://maps.app.goo.gl/xZNZzAhgJByist4W8" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <FaMapMarkerAlt /> School of Computer Science & Engineering, Sandip University, Nashik
          </a>

          {/* Hide "Get in Touch" only on the Projects page */}
          {/* {!isProjectsPage && (
            <Link
              to="/get-in-touch"
              className="inline-block mt-4 px-4 py-2 border border-yellow-400 text-yellow-400 font-medium rounded-lg 
                hover:bg-yellow-400 hover:text-black transition duration-300"
            >
              Get In Touch
            </Link>
          )} */}
        </div>

        {/* Follow Us Section */}
        <div className="w-full flex flex-col items-center md:items-start">
          <h3 className="text-xl font-bold text-yellow-400 mb-4">🔗 Follow Us</h3>
          <p>Stay connected with us for updates, project showcases, and collaborations.</p>
          {/* Social Media Links */}
          <div className="flex items-center justify-center space-x-5 mt-6">
            <motion.a
              href="https://x.com/solutions_27413"
              className="text-gray-700 hover:text-blue-500 transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              {/* X Logo (formerly Twitter) */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </motion.a>

            <motion.a
              href="http://www.linkedin.com/in/sun-nexus-solutions-343378359"
              className="text-gray-700 hover:text-blue-700 transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaLinkedin size={24} />
            </motion.a>

            <motion.a
              href="https://www.instagram.com/sun_nexus_solutions?igsh=ajd4MzE2andlYTZk"
              className="text-gray-700 hover:text-pink-600 transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaInstagram size={24} />
            </motion.a>

            <motion.a
              href="https://www.facebook.com/profile.php?id=61574474772683"
              className="text-gray-700 hover:text-blue-600 transition-colors duration-300"
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaFacebook size={24} />
            </motion.a>

            <motion.a
              href="https://github.com/sunnexussolutions"
              className="text-gray-700 hover:text-gray-900  dark:hover:text-white transition-colors duration-300"
              whileHover={{
                scale: 1.2,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
            >
              <FaGithub size={24} />
            </motion.a>
          </div>
        </div>
      </div>

      {/* © Footer Bottom Text */}
      <p className="text-center text-gray-500 mt-6 mb-2 ml-2 text-sm">
       © {new Date().getFullYear()}  Sun Nexus Solutions.
      </p>

      <p className="text-center text-gray-500 text-[10px]">
        <a href="https://www.linkedin.com/in/yashovardhan-poddar/">Created by Yxsh15</a>
      </p>
    </motion.footer>
  );
};

export default Footer;
