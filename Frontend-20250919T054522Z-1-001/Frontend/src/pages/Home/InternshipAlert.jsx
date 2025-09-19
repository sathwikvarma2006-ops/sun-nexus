import React from 'react';
import { motion } from 'framer-motion';

const InternshipAlert = () => {
    return (
        <div className="flex justify-center items-center w-full mt-8">
            <motion.div 
                className="relative w-[750px] overflow-hidden backdrop-blur-xl bg-yellow-100/60 border-2 border-yellow-400 p-6 rounded-2xl shadow-xl transition-all duration-500 hover:shadow-2xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Glass morphism background effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-200/40 to-blue-300/40 rounded-2xl blur-lg opacity-60 z-0" />
                
                {/* NEW badge with pulsing animation */}
                <motion.div 
                    className="absolute top-4 right-4 bg-red-500 text-white font-bold py-1 px-4 rounded-full shadow-md"
                    initial={{ scale: 0.8, rotate: -5 }}
                    animate={{ 
                        scale: [0.8, 1.2, 1],
                        rotate: [-5, 5, 0]
                    }}
                    transition={{ 
                        duration: 0.6,
                        times: [0, 0.5, 1],
                        repeat: Infinity,
                        repeatType: 'reverse',
                        repeatDelay: 2
                    }}
                >
                    NEW!
                </motion.div>
                
                <div className="relative z-10">
                    {/* Title with gradient text effect */}
                    <motion.h2 
                        className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-800 to-yellow-600 flex items-center"
                        initial={{ x: -20 }}
                        animate={{ x: 0 }}
                        transition={{ duration: 0.4, delay: 0.8 }}
                    >
                        <motion.span 
                            initial={{ rotate: 0 }}
                            animate={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 1, delay: 1, repeat: 2, repeatDelay: 5 }}
                        >
                            🚀
                        </motion.span>
                        <span className="ml-2 mb-2">Join Our Internship Program!</span>
                    </motion.h2>
                    
                    {/* Description with soft color */}
                    <motion.p 
                        className="mt-3 text-yellow-900 text-lg leading-relaxed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                    >
                         Exciting opportunity! Our <span className="font-bold">Summer Internship Program</span> is now open for registrations. 
                        Gain hands-on experience in <span className="font-bold">Python, Machine Learning, Computer Vision,</span> and <span className="font-bold"> NLP</span>. 
                        Don't miss your chance to <span className="font-bold">learn, innovate, </span> and<span className="font-bold"> excel!</span> 
                    </motion.p>
                    
                    {/* Button with glowing effect */}
                    <motion.div
                        className="mt-5 flex justify-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                    >
                        <motion.a 
                            href="/internship" 
                            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md text-lg font-semibold transition-all duration-300 ease-in-out hover:bg-blue-700 hover:shadow-lg hover:scale-105 relative"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Apply Now
                            <span className="absolute inset-0 bg-blue-500 opacity-20 rounded-lg blur-lg"></span>
                        </motion.a>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default InternshipAlert;
