import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import EnhancedHeader from './EnhancedHeader';
import { FaCalendarAlt, FaGlobeAmericas, FaCertificate } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios'; // Import axios

// Plans data (This will be augmented with fetched data)
export const plans = [
    {
        name: "Basic Python (Beginner Level)",
        price: 550,
        duration: "10 Days",
        description: "This level is perfect for students who are new to programming. We'll start with the basics:",
        points: [
            "Introduction to Python programming and core concepts.",
            "Learn about variables, data types, loops, and control structures.",
            "Dive into data structures like lists, dictionaries, and tuples.",
            "An introduction to Linear Regression and how to implement basic machine learning models.",
            "Build a small project using Tkinter for GUI development."
        ],
        features: { report: false }
    },
    {
        name: "Python with Machine Learning (Intermediate Level)",
        price: 650,
        duration: "15 Days",
        description: "Take your Python skills to the next level by exploring the fundamentals of Machine Learning:",
        points: [
            "Introduction to ML algorithms: Supervised and Unsupervised Learning.",
            "Feature Engineering and Model Evaluation techniques.",
            "Hands-on experience with scikit-learn for building ML models.",
            "Dive into classification, regression, and clustering techniques.",
            "Understand real-world applications of ML in fields like finance, healthcare, and more.",
            "Create a project involving data analysis and model implementation."
        ],
        features: { report: false }
    },
    {
        name: "Advanced AI with Python (Expert Level)",
        price: 750,
        duration: "25 Days",
        description: "This expert-level internship focuses on the exciting fields of Computer Vision and Natural Language Processing, with practical applications in AI:",
        points: [
            "Deep dive into TensorFlow and Keras for building neural networks and deep learning models.",
            "Explore OpenCV for Computer Vision applications like object detection and image classification.",
            "Implement state-of-the-art techniques in NLP using libraries like spaCy and NLTK.",
            "Understand cutting-edge research and techniques in AI that are transforming industries.",
            "Work on advanced projects that showcase your skills in AI problem-solving."
        ],
        features: { report: false }
    }
];

const Internship = () => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [internshipAvailability, setInternshipAvailability] = useState({}); // New state for availability
    const navigate = useNavigate();

    useEffect(() => {
        const fetchAvailability = async () => {
            const availability = {};
            for (const plan of plans) {
                try {
                    const res = await axios.get(`http://localhost:5000/api/internships/${encodeURIComponent(plan.name)}`);
                    const { finalDate, slots } = res.data;

                    const isClosed = finalDate && new Date() > new Date(finalDate);

                    // For slots, we need to count existing registrations. This is a backend task.
                    // For now, we'll assume the backend will provide a 'currentRegistrations' count
                    // or a direct 'isFull' flag. Since we don't have that, we'll just check finalDate.
                    // A more complete solution would involve another backend endpoint to get current registration count.

                    availability[plan.name] = {
                        isAvailable: !isClosed, // Only check finalDate for now
                        message: isClosed ? "Registration Closed" : "",
                        // Add isFull: true/false and message: "Slots Full" if backend provides count
                    };
                } catch (err) {
                    console.error(`Failed to fetch availability for ${plan.name}:`, err);
                    availability[plan.name] = {
                        isAvailable: false,
                        message: "Error checking availability",
                    };
                }
            }
            setInternshipAvailability(availability);
        };

        fetchAvailability();
    }, []); // Run once on component mount

    const handleApplyNow = () => {
        navigate('/internship-payment');
    };
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: 'spring', stiffness: 100 }
        }
    };

    const fadeIn = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.6 } }
    };

    return (
        // Added pt-[75px] to account for the fixed navbar height
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white pt-[75px]">
            <motion.div
                className="max-w-4xl mx-auto px-4 py-8"
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                <EnhancedHeader />

                <motion.div
                    className="mb-12 p-8 backdrop-blur-xl bg-white/20 rounded-2xl shadow-xl border border-white/60"
                    variants={itemVariants}
                >
                    <p className="mb-4 text-blue-700">
                        We are thrilled to offer an exclusive internship program designed specifically for 1st, 2nd, and 3rd-year students
                        looking to dive deep into the world of Python programming and explore its applications in Machine Learning (ML),
                        Computer Vision (CV), and Natural Language Processing (NLP).
                    </p>
                    <p className="text-blue-700">
                        Whether you're just starting out or you're ready to tackle advanced AI projects, our program is tailored to provide
                        you with the skills and hands-on experience to advance your career in tech.
                    </p>
                </motion.div>

                <motion.section
                    className="mb-12"
                    variants={itemVariants}
                >
                    <h2 className="text-2xl font-semibold mb-6 text-blue-700">💡 Why Join Our Summer Internship Program?</h2>
                    <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            {
                                title: "Work on Real-World Projects",
                                description: "Gain practical, hands-on experience with real-world applications of Python programming in cutting-edge fields like ML, CV, and NLP."
                            },
                            {
                                title: "Receive Mentorship",
                                description: "Learn directly from industry experts and experienced professionals, ensuring that you get the guidance you need to grow."
                            },
                            {
                                title: "Boost Your Resume",
                                description: "Stand out in the competitive job market with a recognized certificate of completion from Nexus Solutions."
                            },
                            {
                                title: "Collaborate & Network",
                                description: "Connect with like-minded peers, expand your professional network, and build lasting relationships in the tech industry."
                            }
                        ].map((benefit, index) => (
                            <motion.div
                                key={index}
                                className="p-6 rounded-xl backdrop-blur-xl bg-white/30 border border-white/60 shadow-lg hover:shadow-xl transition-shadow"
                                whileHover={{ scale: 1.03 }}
                                variants={fadeIn}
                            >
                                <h3 className="text-lg font-medium mb-2 text-blue-600 flex items-center">
                                    <span className="text-yellow-500 mr-2"></span> {benefit.title}
                                </h3>
                                <p className="text-black">{benefit.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.section>

                <motion.section
                    className="mb-12"
                    variants={itemVariants}
                >
                    <h2 className="text-2xl font-semibold mb-6 text-blue-700">🎯 Internship Plans and Detailed Curriculum</h2>

                    <div className="space-y-6">
                        {plans.map((plan, index) => {
                            const availability = internshipAvailability[plan.name] || { isAvailable: true, message: "Loading..." };
                            const isPlanAvailable = availability.isAvailable;
                            const statusMessage = availability.message;

                            return (
                                <motion.div
                                    key={index}
                                    className={`overflow-hidden transition-all ${selectedPlan === index ? 'ring-2 ring-yellow-400 shadow-xl' : 'shadow-md hover:shadow-lg'} ${!isPlanAvailable ? 'opacity-50 cursor-not-allowed' : ''}`}
                                    whileHover={{ y: isPlanAvailable ? -5 : 0 }}
                                    onClick={() => isPlanAvailable && setSelectedPlan(index)}
                                    variants={fadeIn}
                                >
                                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-4 text-white backdrop-blur-lg border-b border-white/20">
                                        <h3 className="text-xl font-medium flex items-center justify-between">
                                            <span className="flex items-center">
                                                <span className="text-yellow-300 mr-2">🔹</span> {plan.name}
                                            </span>
                                            <span className="font-bold text-yellow-300">₹{plan.price}</span>
                                        </h3>
                                        <p className="text-blue-50 text-sm italic">Duration: {plan.duration}</p>
                                    </div>
                                    <div className="p-6 backdrop-blur-xl bg-white/40 rounded-b-xl border border-white/50">
                                        <p className="mb-2 text-blue-700">{plan.description}</p>
                                        {plan.points.length > 0 && (
                                            <ul className="list-disc pl-6 space-y-1 text-blue-700">
                                                {plan.points.map((point, idx) => (
                                                    <li key={idx}>{point}</li>
                                                ))}
                                            </ul>
                                        )}
                                        {!isPlanAvailable && (
                                            <p className="text-red-600 font-semibold mt-4">{statusMessage}</p>
                                        )}
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.section>

                <motion.section
                    className="mb-12"
                    variants={itemVariants}
                >
                    <h2 className="text-2xl font-semibold mb-6 text-blue-700">Your Certificate of Achievement</h2>
                    <motion.div
                        className="overflow-hidden rounded-xl border-2 border-yellow-400 shadow-xl"
                        whileHover={{ scale: 1.02 }}
                    >
                        <div className="relative">
                            <img
                                src="certificate.jpg"
                                alt="Certificate Preview"
                                className="w-full h-auto object-cover"
                            />
                        </div>
                        <div className="p-4 text-center backdrop-blur-xl bg-white/40 border-t border-white/60">
                            <p className="text-blue-600 font-medium">Boost your resume with our industry-recognized certification</p>
                        </div>
                    </motion.div>
                </motion.section>

                <motion.section
                    className="mb-12"
                    variants={itemVariants}
                >
                    <h2 className="text-3xl font-semibold mb-6 text-blue-700"> Internship Timeline</h2>
                    <motion.div
                        className="grid md:grid-cols-3 gap-6"
                        variants={containerVariants}
                    >
                        {[
                            {
                                icon: (
                                    <div className="flex justify-center mb-2">
                                        <FaCalendarAlt className="text-blue-500 text-3xl" />
                                    </div>
                                ),
                                title: "Starts",
                                description: "June 2025"
                            },
                            {
                                icon: (
                                    <div className="flex justify-center mb-2">
                                        <FaGlobeAmericas className="text-blue-500 text-3xl" />
                                    </div>
                                ),
                                title: "Mode",
                                description: "Online"
                            },
                            {
                                icon: (
                                    <div className="flex justify-center mb-2">
                                        <FaCertificate className="text-blue-500 text-3xl" />
                                    </div>
                                ),
                                title: "Certification",
                                description: "Minimum 50% score required"
                            }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                className="p-6 rounded-xl backdrop-blur-xl bg-white/30 border border-white/60 shadow-md hover:shadow-lg transition-shadow text-center"
                                whileHover={{ y: -5 }}
                                variants={fadeIn}
                            >
                                <span className="text-3xl mb-2 block">{item.icon}</span>
                                <h3 className="font-semibold text-yellow-600">{item.title}</h3>
                                <p className="text-black">{item.description}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.section>

                <motion.section
                    className="mb-12"
                    variants={itemVariants}
                >
                    <h2 className="text-2xl font-semibold mb-6 text-blue-700">Key Features:</h2>
                    <div className="space-y-6">
                        {[
                            {
                                title: "LMS Dashboard",
                                description: "All lectures will be delivered online through our Learning Management System (LMS). You will have access to recorded lectures, assignments, and attendance tracking, making it easy to catch up or review content."
                            },
                            {
                                title: "Kahoot Quizzes",
                                description: "After every lecture, you will participate in interactive Kahoot quizzes based on the material covered. The top 10 students with the highest average scores across the entire internship will receive a Letter of Recommendation (LOR), adding value to your professional portfolio."
                            },
                            {
                                title: "Final Exam",
                                description: "At the end of the internship, there will be a final exam. You need to score at least 50% in the exam to earn your internship certificate."
                            }
                        ].map((feature, index) => (
                            <motion.div
                                key={index}
                                className="rounded-xl overflow-hidden shadow-lg"
                                whileHover={{ scale: 1.02 }}
                                variants={fadeIn}
                            >
                                <div className="bg-gradient-to-r from-blue-500/80 to-blue-600/80 backdrop-blur-xl p-6 border border-white/30">
                                    <h3 className="font-medium text-lg text-white mb-2">{feature.title}</h3>
                                    <p className="text-blue-50">{feature.description}</p>
                                 </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                <motion.section
                    className="mb-12"
                    variants={itemVariants}
                >
                    <h2 className="text-2xl font-semibold mb-6 text-blue-700">Discounts for Referrals</h2>
                    <motion.div
                        className="p-6 backdrop-blur-xl bg-white/30 rounded-xl border border-white/60 shadow-lg"
                        whileHover={{ scale: 1.02 }}
                    >
                        <p className="mb-4 text-blue-700 font-medium">Bring your friends along and save more!</p>
                        <div className="grid md:grid-cols-3 gap-4">
                            {[
                                { friends: 1, discount: "₹50" },
                                { friends: 2, discount: "₹75" },
                                { friends: "3+", discount: "₹100" }
                            ].map((tier, index) => (
                                <motion.div
                                    key={index}
                                    className="rounded-lg overflow-hidden shadow-md"
                                    whileHover={{ y: -5 }}
                                    variants={fadeIn}
                                >
                                    <div className="bg-gradient-to-br from-yellow-300/80 to-yellow-400/80 backdrop-blur-xl p-4 text-center h-full flex flex-col justify-center border border-white/40">
                                        <p className="text-blue-800 font-bold text-lg mb-1">{tier.discount} OFF</p>
                                        <p className="text-blue-900">For {tier.friends} {tier.friends === 1 ? 'friend' : 'friends'}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.section>

                <motion.section
                    variants={itemVariants}
                >
                    <h2 className="text-2xl font-semibold mb-6 text-blue-700">Application Process</h2>
                    <motion.div
                        className="p-8 backdrop-blur-xl bg-white/30 rounded-xl border border-white/60 shadow-lg text-center"
                        whileHover={{ scale: 1.02 }}
                    >
                        <p className="mb-4 text-blue-700">To apply, simply submit your details and select the level you wish to join (Basic Python, Python with Machine Learning, or Advanced AI with Python).</p>
                        <p className="font-medium text-yellow-600 text-lg mb-6">The slots are limited, so apply soon!</p>
                        <motion.button
                            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-medium py-3 px-8 rounded-lg shadow-md hover:shadow-lg transition-all backdrop-blur-sm border border-white/20"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleApplyNow}
                        >
                            Apply Now
                        </motion.button>
                    </motion.div>
                </motion.section>
            </motion.div>
        </div>
    );
};
export default Internship;
