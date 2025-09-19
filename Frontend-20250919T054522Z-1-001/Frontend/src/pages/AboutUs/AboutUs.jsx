import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const AboutUs = () => {
    return (
        <div className="bg-[#001F3F] text-white">
            {/* 🚀 Hero Section with Background Video */}
            <section className="relative flex flex-col items-center justify-center h-[95vh] overflow-hidden">
                {/* Video Background */}
                <video
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    loop
                    muted
                >
                    <source src="nhero.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                <motion.h1
                    className="text-5xl font-bold text-yellow-400 relative z-10 text-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                >
                    Innovation, Collaboration, and Technology
                </motion.h1>
            </section>

            {/* 🌟 Who We Are */}
            <motion.section
                className="max-w-5xl mx-auto py-16 px-6 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
            >
                <h2 className="text-4xl font-bold text-yellow-400 mb-6">Who We Are ?</h2>
                <p className="text-lg text-gray-300 leading-relaxed">
                    At <span className="text-yellow-400 font-semibold">Sun Nexus Solutions</span>, we are a student-driven tech club dedicated to bridging the gap between academia and industry through cutting-edge projects and collaborations. Our team thrives on innovation, research, and real-world applications, empowering students to develop practical skills while delivering solutions that make an impact.
                </p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                    {[
                        { title: "🔹 Multidisciplinary Expertise", desc: "We explore AI, software, IoT, cloud, and data science, providing hands-on experience to develop real-world solutions and enhance technical expertise across multiple domains." },
                        { title: "🔹 Industry-Oriented Projects", desc: "We solve real-world challenges through automation, AI-driven solutions, and scalable applications, ensuring students gain practical exposure and industry-relevant experience for career growth." },
                        { title: "🔹 Collaboration & Growth", desc: "We provide a learning-driven environment where students collaborate, engage with mentors, and develop technical and professional skills through innovative projects and real-world problem-solving." }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            className="p-6 bg-white bg-opacity-10 rounded-lg shadow-lg hover:scale-105 transition"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <h3 className="text-xl font-semibold text-yellow-400">{item.title}</h3>
                            <p>{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            <section className="bg-[#002B5B] py-16">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="relative mb-16 pb-4 flex flex-col items-center">
                        <h2 className="text-5xl font-bold text-center mb-2">
                            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-yellow-500">Meet Our Team</span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-yellow-300 to-yellow-500 mt-2"></div>
                        <div className="w-16 h-1 bg-yellow-300 opacity-60 mt-2"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {[
                            { name: "[Mentor Name]", role: "Mentor", desc: "Guiding members with technical expertise.", img: "/path-to-mentor-image.jpg" },
                            { name: "Murali Krishna", role: "Club President", desc: "Leading the vision and direction of Nexus Solutions.", img: "president.jpg" },
                            { name: "Varshith Naidu", role: "Vice President", desc: "Overseeing operations and project execution.", img: "vicepresident.jpg" },
                            { name: "Fansa Khan", role: "Secretary", desc: "Managing communications and event planning.", img: "secretary.jpg" }
                        ].map((member, index) => (
                            <motion.div
                                key={index}
                                className="flex items-center space-x-6 p-6 bg-white bg-opacity-10 rounded-lg shadow-lg"
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.0, delay: index * 0.3 }}
                            >
                                <img
                                    src={member.img}
                                    alt={member.role}
                                    className="w-48 h-48 object-cover rounded-lg border-2 border-yellow-300"
                                />
                                <div>
                                    <h3 className="text-2xl font-bold text-yellow-400">{member.name}</h3>
                                    <p className="text-gray-300">{member.role}</p>
                                    <p className="text-sm text-gray-400">{member.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 💡 Why Join Nexus Solutions? */}
            <motion.section
                className="max-w-5xl mx-auto py-16 px-6 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <h2 className="text-4xl font-bold text-yellow-400 mb-6">Why Sun Join Nexus Solutions?</h2>
                <p className="text-lg text-gray-300">
                    At <span className="text-yellow-400 font-semibold">Nexus Solutions</span>, we provide a dynamic platform for students to gain <span className="text-yellow-400 font-semibold">real-world experience</span> by working on live projects that align with industry standards. Our collaborative community fosters innovation, allowing you to connect with like-minded peers, mentors, and industry professionals who help you refine your skills. Beyond learning, we focus on <span className="text-yellow-400 font-semibold">professional growth</span>, helping you build a strong portfolio, enhance your technical expertise, and boost your career prospects in cutting-edge fields like AI, software development, and IoT.
                </p>

                <div className="mt-8 flex justify-center space-x-6">
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Link to="/grow-with-us" className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-lg shadow-md hover:bg-yellow-500 transition">
                            Join Now
                        </Link>
                    </motion.div>
                    <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Link to="/get-in-touch" className="px-6 py-3 bg-white text-black font-semibold rounded-lg shadow-md hover:bg-gray-300 transition">
                            Get a Project
                        </Link>
                    </motion.div>
                </div>
            </motion.section>
        </div>
    );
};

export default AboutUs;
