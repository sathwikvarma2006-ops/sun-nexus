import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ThankYou = () => {
  return (
    <motion.div
      className="flex items-center justify-center min-h-screen bg-gray-900 text-white"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center p-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold mb-4">Thank You!</h1>
        <p className="text-lg">Your payment was successful and your form has been submitted.</p>
        <p className="text-md mt-2">We appreciate your business. You can go to the dashboard to check your application now.</p>
        <Link to="/dashboard">
          <button className="mt-6 px-6 py-2 bg-white text-purple-600 font-semibold rounded-lg shadow-md hover:bg-gray-100 transition-colors">
            Go to Dashboard
          </button>
        </Link>
      </div>
    </motion.div>
  );
};

export default ThankYou;
