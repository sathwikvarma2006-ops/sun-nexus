import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

// Custom SVG Icons
const CheckIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const TrendingUpIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
    />
  </svg>
);

const PlansWeOffer = () => {
  const navigate = useNavigate();

  const plans = [
    {
      name: "ProjectOnly",
      title: "Project Only",
      icon: <TrendingUpIcon className="w-12 h-12 text-blue-500" />,
      description: "Get a fully functional project tailored to your needs.",
      features: [
        "Complete working project with clean implementation",
        "Guided walkthrough on setup and usage",
        "One-time deployment support",
      ],
      eligibility:
        "Anyone looking for a ready-made academic or professional project",
      fees: ["One-time payment for the project", "No hidden charges"],
      cta: "Perfect for students who just need the project without extras.",
      color: "bg-blue-50",
      price: 2000, // Example price in INR
      includedServices: {
        documentation: false,
        presentation: false,
        sourceCode: false,
      },
    },
    {
      name: "FullPackage",
      title: "Project + Documentation, Presentation & Source Code",
      icon: <CheckIcon className="w-12 h-12 text-green-500" />,
      description:
        "Get the complete package including project, documentation, presentation slides, and source code.",
      features: [
        "Fully functional project tailored to your requirements",
        "Comprehensive documentation for report submissions",
        "Presentation slides ready for viva or demo",
        "Complete source code with explanations",
        "Support for setup, execution, and modifications",
      ],
      eligibility:
        "Recommended for students who want the full package for academic submissions",
      fees: ["One-time payment for the full package", "No hidden charges"],
      cta: "Best option if you need everything — project, docs, slides, and code.",
      color: "bg-green-50",
      price: 2000, // Example price in INR
      includedServices: {
        documentation: true,
        presentation: true,
        sourceCode: true,
      },
    },
  ];

  const handleSelectPlan = (plan) => {
    const { icon, ...planData } = plan;
    navigate("/get-in-touch", {
      state: {
        selectedPlan: planData,
        selectedServices: plan.includedServices,
      },
    });
  };

  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            💼 Opportunities We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore our flexible plans — from standalone projects to complete
            packages with documentation, presentations, and source code —
            tailored to meet your academic and professional needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`rounded-xl shadow-lg p-6 ${plan.color} hover:shadow-xl transition-all duration-300`}
            >
              <div className="flex items-center mb-4">
                {plan.icon}
                <h3 className="ml-4 text-2xl font-semibold">{plan.title}</h3>
              </div>
              <p className="text-gray-700 mb-4">{plan.description}</p>
              <ul className="space-y-2 mb-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <CheckIcon className="w-5 h-5 mt-1 mr-2 text-green-500" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <p className="font-semibold text-gray-800 mb-2">Eligibility:</p>
              <p className="text-gray-700 mb-4">{plan.eligibility}</p>
              <p className="font-semibold text-gray-800 mb-2">Fees:</p>
              <ul className="text-gray-700 list-disc list-inside mb-4">
                {plan.fees.map((fee, idx) => (
                  <li key={idx}>{fee}</li>
                ))}
              </ul>
              <p className="italic text-purple-700 font-medium mb-6">
                {plan.cta}
              </p>
              <button
                onClick={() => handleSelectPlan(plan)}
                className="w-full block text-center bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <h3 className="text-2xl font-semibold mb-4">Need a Custom Project</h3>
          <p className="text-gray-600 mb-6">Not sure what you want?</p>
          <button
            onClick={() => navigate("/get-in-touch")}
            className="bg-purple-600 text-white px-8 py-3 rounded-lg 
                         hover:bg-purple-700 transition-transform duration-200 ease-in-out 
                        hover:scale-105 active:scale-95"
          >
            Get In Touch
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default PlansWeOffer;
