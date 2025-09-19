import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
      duration: 1.5,
    },
  },
};

const titleVariants = {
  hidden: { y: -20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 1.5, ease: "easeOut" },
  },
};

const subtitleVariants = {
  hidden: { y: 10, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 1.5, ease: "easeOut" },
  },
};

const EnhancedHeader = () => {
  return (
    <motion.header
      className="mb-16 text-center py-8 relative overflow-hidden"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.15 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="absolute top-8 left-16 w-24 h-24 rounded-full bg-blue-300" />
        <div className="absolute bottom-12 right-20 w-36 h-36 rounded-full bg-blue-400" />
        <div className="absolute top-24 right-32 w-16 h-16 rounded-full bg-blue-500" />
        <div className="absolute bottom-8 left-24 w-14 h-14 rounded-full bg-yellow-400 opacity-60" />
      </motion.div>

      <motion.div className="relative z-10">
        <motion.h1
          className="text-6xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-800 via-blue-600 to-yellow-400 p-2"
          variants={titleVariants}
        >
          <motion.span
            // className="inline-block"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            Sun Nexus Solutions' Summer Internship Program
          </motion.span>
        </motion.h1>

        <motion.p
          className="text-2xl font-semibold flex items-center justify-center gap-3 text-blue-600"
          variants={subtitleVariants}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut", repeat: Infinity, repeatDelay: 3 }}
          >
            ✨
          </motion.span>
          Starting June 2025
          <motion.span
            className="text-yellow-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut", repeat: Infinity, repeatDelay: 3 }}
          >
            🌟
          </motion.span>
        </motion.p>

        <motion.div
          className="mt-6"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.8 }}
        >
          <div className="h-1 w-32 bg-gradient-to-r from-blue-700 to-yellow-400 mx-auto rounded-full" />
        </motion.div>
      </motion.div>
    </motion.header>
  );
};

export default EnhancedHeader;
