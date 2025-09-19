import React, { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from 'react-toastify';

const InternshipPayment = () => {
    const navigate = useNavigate();
    // Define available courses
    const plans = [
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

    useEffect(() => {
        // Use CSS transform instead of zoom for better browser compatibility
        document.body.style.transform = "scale(0.72)";
        document.body.style.transformOrigin = "top left";
        document.body.style.width = "138.9%"; // 100 / 0.72 = approx 138.9%
        
        // Cleanup function to reset the styles when component unmounts
        return () => {
            document.body.style.transform = "";
            document.body.style.transformOrigin = "";
            document.body.style.width = "";
        };
    }, []);

    const location = useLocation();
    
    // Get selected plan from location state or use the default plan
    const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);
    
    // Initialize main student's services
    const [primaryStudentServices, setPrimaryStudentServices] = useState({
        report: false
    });
    
    const [phoneNumber, setPhoneNumber] = useState("");
    const [email, setEmail] = useState("");
    const [city, setCity] = useState("");
    const [state, setState] = useState("Select State/UT");
    const [college, setCollege] = useState("");
    const [year, setYear] = useState("Select Year of Study");
    const [fieldOfStudy, setFieldOfStudy] = useState("");
    
    // Combined registration structure (primary student + referrals)
    const [registrations, setRegistrations] = useState([
        { name: "", wantsReport: false } // Primary student (you)
    ]);

    // Service prices
    const servicePrices = {
        report: 150
    };

    // Calculate referral discount based on number of additional registrations
    const calculateReferralDiscount = () => {
        const referralCount = registrations.length - 1; // Exclude primary student
        if (referralCount === 1) return 50;
        if (referralCount === 2) return 75;
        if (referralCount === 3) return 100;
        return 0;
    };

    const referralDiscount = calculateReferralDiscount();

    // Calculate total price for all registrations
    const calculateTotalPrice = () => {
        const baseCost = plans[selectedPlanIndex].price;
        
        return registrations.reduce((total, registration, index) => {
            const studentCost = baseCost + (registration.wantsReport ? servicePrices.report : 0);
            // Apply discount to all students if there are referrals
            const discount = index === 0 && registrations.length > 1 ? referralDiscount : (index > 0 ? referralDiscount : 0);
            return total + (studentCost - discount);
        }, 0);
    };

    const totalPrice = calculateTotalPrice();

    // Handle primary student report toggle
    const togglePrimaryReport = () => {
        const updatedRegistrations = [...registrations];
        updatedRegistrations[0].wantsReport = !updatedRegistrations[0].wantsReport;
        setRegistrations(updatedRegistrations);
    };

    // Handle referral report toggle
    const toggleReferralReport = (index) => {
        const updatedRegistrations = [...registrations];
        updatedRegistrations[index].wantsReport = !updatedRegistrations[index].wantsReport;
        setRegistrations(updatedRegistrations);
    };

    // Handle phone number input (restrict to 10 digits)
    const handlePhoneChange = (e) => {
        const input = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
        if (input.length <= 10) setPhoneNumber(input);
    };

    // Handle course selection change
    const handleCourseChange = (index) => {
        setSelectedPlanIndex(index);
    };

    // Handle referral name change
    const handleReferralNameChange = (index, name) => {
        const updatedRegistrations = [...registrations];
        updatedRegistrations[index].name = name;
        setRegistrations(updatedRegistrations);
    };

    // Add referral (up to max of 3 total registrations)
    const addReferral = () => {
        if (registrations.length < 4) { // Max 4 (primary + 3 referrals)
            setRegistrations([...registrations, { name: "", wantsReport: false }]);
        }
    };

    // Remove referral
    const removeReferral = (index) => {
        // Don't remove primary student (index 0)
        if (index > 0) {
            const updatedRegistrations = [...registrations];
            updatedRegistrations.splice(index, 1);
            setRegistrations(updatedRegistrations);
        }
    };

    const loadScript = (src) => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => {
                resolve(true);
            };
            script.onerror = () => {
                resolve(false);
            };
            document.body.appendChild(script);
        });
    };

    const handleSubmit = async () => {
        // Validation Logic
        if (!registrations[0].name) {
            alert("Please enter your full name.");
            return;
        }
        if (!email) {
            alert("Please enter your email.");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }
        if (!phoneNumber) {
            alert("Please enter your phone number.");
            return;
        }
        if (phoneNumber.length !== 10) {
            alert("Phone number must be 10 digits long.");
            return;
        }
        if (!city) {
            alert("Please enter your city.");
            return;
        }
        if (state === "Select State/UT") {
            alert("Please select your state/UT.");
            return;
        }
        if (!college) {
            alert("Please enter your college/university name.");
            return;
        }
        if (year === "Select Year of Study") {
            alert("Please select your year of study.");
            return;
        }
        if (!fieldOfStudy) {
            alert("Please enter your field of study.");
            return;
        }

        // Validate referral names
        for (let i = 1; i < registrations.length; i++) {
            if (!registrations[i].name) {
                alert(`Please enter the name for Friend ${i}.`);
                return;
            }
        }

        const formDataToSend = {
            primaryStudent: {
                name: registrations[0].name,
                email: email,
                phoneNumber: phoneNumber,
                city: city,
                state: state,
                college: college,
                year: year,
                fieldOfStudy: fieldOfStudy,
                wantsReport: registrations[0].wantsReport,
            },
            referrals: registrations.slice(1).map(reg => ({
                name: reg.name,
                wantsReport: reg.wantsReport,
            })),
            internship: plans[selectedPlanIndex].name,
            totalPrice: totalPrice,
        };

        try {
            const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
            if (!res) {
                alert("Razorpay SDK failed to load. Are you online?");
                return;
            }

            const { data: { key } } = await axios.get("http://localhost:5000/api/payments/get-key");

            const orderAmount = totalPrice; // Use totalPrice directly for internship payment
            const result = await axios.post("http://localhost:5000/api/payments/create-order", {
                amount: orderAmount,
            });

            if (!result) {
                alert("Server error. Are you online?");
                return;
            }

            const { amount, id: order_id, currency } = result.data;

            const options = {
                key: key,
                amount: amount.toString(),
                currency: currency,
                name: "NXS Solution",
                description: "Internship Registration",
                order_id: order_id,
                handler: async function (response) {
                    const paymentData = {
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_signature: response.razorpay_signature,
                        ...formDataToSend // Include all form data
                    };

                    const token = localStorage.getItem('token');
                    if (!token) {
                        alert("You are not logged in. Please log in to proceed.");
                        navigate("/login"); // Redirect to login page
                        return;
                    }
                    const config = {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    };

                    const verificationResult = await axios.post("http://localhost:5000/api/payments/verify", paymentData, config);
                    console.log("Payment verification result:", verificationResult.data);

                    if (verificationResult.data.success) {
                        try {
                            // Submit internship form data after successful payment
                            const finalFormData = {
                                ...formDataToSend,
                                razorpay_payment_id: response.razorpay_payment_id,
                            };
                            await axios.post("http://localhost:5000/api/forms/submit-internship-form", finalFormData, config);
                            toast.success("Internship registration successful!"); // Toast message
                            navigate("/thank-you"); // Redirect to thank you page
                        } catch (formSubmitError) {
                            console.error("Error submitting internship form:", formSubmitError);
                            toast.error("Error submitting internship form. Please contact support.");
                        }
                    } else {
                        alert("Payment verification failed: " + verificationResult.data.message);
                    }
                },
                prefill: {
                    name: formDataToSend.primaryStudent.name,
                    email: formDataToSend.primaryStudent.email,
                    contact: formDataToSend.primaryStudent.phoneNumber,
                },
                notes: {
                    address: `${formDataToSend.primaryStudent.city}, ${formDataToSend.primaryStudent.state}`,
                },
                theme: {
                    color: "#61dafb",
                },
                methods: ["upi", "card", "netbanking", "wallet"]
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();
        } catch (error) {
            console.error("Error during the process:", error);
            alert("An error occurred. Please try again.");
        }
    };

    return (
        <div className="flex items-center py-[100px] justify-center min-h-screen bg-gray-900">
            <motion.div
                className="h-auto w-[1500px] max-w-5xl bg-gradient-to-r from-purple-500 to-pink-500 p-8 rounded-xl shadow-lg flex flex-col md:flex-row"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Form Section */}
                <div className="flex-1 py-2 px-5 text-white">
                    <h2 className="text-xl font-bold mb-4">Internship Application</h2>
                    <input 
                        type="text" 
                        placeholder="Full Name" 
                        value={registrations[0].name}
                        onChange={(e) => handleReferralNameChange(0, e.target.value)}
                        className="w-full p-3 rounded-lg mb-3 bg-white text-black" 
                    />
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />

                    {/* Phone Number with +91 Prefix */}
                    <div className="flex items-center bg-white rounded-lg p-3 mb-3">
                        <span className="text-gray-700 pr-2">+91</span>
                        <input
                            type="text"
                            placeholder="Phone No"
                            value={phoneNumber}
                            onChange={handlePhoneChange}
                            maxLength="10"
                            className="w-full text-black outline-none"
                        />
                    </div>

                    {/* Address Section (State & City) */}
                    <label className="block text-white font-semibold mb-1">Address</label>
                    <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />
                    <select value={state} onChange={(e) => setState(e.target.value)} className="w-full p-3 rounded-lg mb-3 bg-white text-black relative z-50 max-h-60 overflow-y-auto">
                        <option>Select State/UT</option>
                        <option>Andhra Pradesh</option>
                        <option>Arunachal Pradesh</option>
                        <option>Assam</option>
                        <option>Bihar</option>
                        <option>Chhattisgarh</option>
                        <option>Goa</option>
                        <option>Gujarat</option>
                        <option>Haryana</option>
                        <option>Himachal Pradesh</option>
                        <option>Jharkhand</option>
                        <option>Karnataka</option>
                        <option>Kerala</option>
                        <option>Madhya Pradesh</option>
                        <option>Maharashtra</option>
                        <option>Manipur</option>
                        <option>Meghalaya</option>
                        <option>Mizoram</option>
                        <option>Nagaland</option>
                        <option>Odisha</option>
                        <option>Punjab</option>
                        <option>Rajasthan</option>
                        <option>Sikkim</option>
                        <option>Tamil Nadu</option>
                        <option>Telangana</option>
                        <option>Tripura</option>
                        <option>Uttar Pradesh</option>
                        <option>Uttarakhand</option>
                        <option>West Bengal</option>
                    </select>

                    {/* Course Selection */}
                    <h3 className="text-lg font-semibold mt-4 pb-2">Course Selection</h3>
                    <select 
                        className="w-full p-3 rounded-lg mb-3 bg-white text-black"
                        value={selectedPlanIndex}
                        onChange={(e) => handleCourseChange(parseInt(e.target.value))}
                    >
                        {plans.map((plan, index) => (
                            <option key={index} value={index}>
                                {plan.name} - ₹{plan.price} - {plan.duration}
                            </option>
                        ))}
                    </select>

                    {/* Educational Information */}
                    <h3 className="text-lg font-semibold mt-4 pb-2">Educational Information</h3>
                    <input type="text" placeholder="College/University Name" value={college} onChange={(e) => setCollege(e.target.value)} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />
                    <select value={year} onChange={(e) => setYear(e.target.value)} className="w-full p-3 rounded-lg mb-3 bg-white text-black">
                        <option>Select Year of Study</option>
                        <option>1st Year</option>
                        <option>2nd Year</option>
                        <option>3rd Year</option>
                    </select>
                    <input type="text" placeholder="Field of Study" value={fieldOfStudy} onChange={(e) => setFieldOfStudy(e.target.value)} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />

                    {/* Primary student Additional Services */}
                    <h3 className="text-lg font-semibold mt-4">Additional Services</h3>
                    <div className="mt-2 mb-4">
                        <label className="flex items-center space-x-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={registrations[0].wantsReport}
                                onChange={togglePrimaryReport}
                                className="h-5 w-5"
                            />
                            <span>Internship Report for You (+₹{servicePrices.report})</span>
                        </label>
                    </div>

                    {/* Group Registration & Referrals */}
                    <div className="mt-4 mb-2 bg-purple-600 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-semibold">Group Registration</h3>
                            {registrations.length < 4 && (
                                <button 
                                    onClick={addReferral}
                                    className="px-3 py-1 bg-white text-purple-600 rounded-lg hover:bg-gray-100 transition"
                                >
                                    + Add Friend
                                </button>
                            )}
                        </div>
                        
                        <p className="text-sm mb-3">Register with friends for discounts! (Max 3 friends)</p>
                        
                        {/* Referral students */}
                        {registrations.slice(1).map((registration, idx) => {
                            const actualIndex = idx + 1; // Actual index in registrations array
                            return (
                                <div key={actualIndex} className="mb-4 bg-purple-700 p-3 rounded-lg">
                                    <div className="flex justify-between items-center mb-2">
                                        <h4 className="font-semibold">Friend {actualIndex}</h4>
                                        <button 
                                            onClick={() => removeReferral(actualIndex)}
                                            className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                    
                                    <input
                                        type="text"
                                        placeholder={`Friend ${actualIndex}'s Name`}
                                        value={registration.name}
                                        onChange={(e) => handleReferralNameChange(actualIndex, e.target.value)}
                                        className="w-full p-3 rounded-lg mb-2 bg-white text-black"
                                    />
                                    
                                    <label className="flex items-center space-x-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={registration.wantsReport}
                                            onChange={() => toggleReferralReport(actualIndex)}
                                            className="h-5 w-5"
                                        />
                                        <span>Internship Report (+₹{servicePrices.report})</span>
                                    </label>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Pricing & Payment Section */}
                <div className="flex-1 p-6 bg-white rounded-xl text-black">
                    <h2 className="text-xl font-bold mb-4">Internship Details</h2>
                    <div className="p-4 bg-blue-50 rounded-lg mb-4">
                        <h3 className="font-bold text-blue-700">{plans[selectedPlanIndex].name}</h3>
                        <p className="text-blue-600">Duration: {plans[selectedPlanIndex].duration}</p>
                    </div>
                    
                    <h2 className="text-xl font-bold mb-4">Price Breakdown</h2>
                    
                    {/* Primary registration */}
                    <div className="mb-4">
                        <p className="font-semibold">{registrations[0].name || "Your Registration"}</p>
                        <p className="flex justify-between ml-4 mb-1">
                            Base Cost: <span>₹{plans[selectedPlanIndex].price}</span>
                        </p>
                        {registrations[0].wantsReport && (
                            <p className="flex justify-between ml-4 mb-1">
                                Internship Report: <span>+₹{servicePrices.report}</span>
                            </p>
                        )}
                        {registrations.length > 1 && (
                            <p className="flex justify-between ml-4 mb-1 text-green-600">
                                Referral Discount: <span>-₹{referralDiscount}</span>
                            </p>
                        )}
                        <p className="flex justify-between ml-4 font-medium border-t border-gray-200 pt-1">
                            Subtotal: <span>₹{plans[selectedPlanIndex].price + (registrations[0].wantsReport ? servicePrices.report : 0) - (registrations.length > 1 ? referralDiscount : 0)}</span>
                        </p>
                    </div>
                    
                    {/* Referral registrations */}
                    {registrations.slice(1).map((registration, idx) => {
                        const actualIndex = idx + 1;
                        const studentCost = plans[selectedPlanIndex].price + (registration.wantsReport ? servicePrices.report : 0) - referralDiscount;
                        return (
                            <div key={actualIndex} className="mb-4">
                                <p className="font-semibold">{registration.name || `Friend ${actualIndex}`}</p>
                                <p className="flex justify-between ml-4 mb-1">
                                    Base Cost: <span>₹{plans[selectedPlanIndex].price}</span>
                                </p>
                                {registration.wantsReport && (
                                    <p className="flex justify-between ml-4 mb-1">
                                        Internship Report: <span>+₹{servicePrices.report}</span>
                                    </p>
                                )}
                                <p className="flex justify-between ml-4 mb-1 text-green-600">
                                    Referral Discount: <span>-₹{referralDiscount}</span>
                                </p>
                                <p className="flex justify-between ml-4 font-medium border-t border-gray-200 pt-1">
                                    Subtotal: <span>₹{studentCost}</span>
                                </p>
                            </div>
                        );
                    })}
                    
                    <hr className="my-3 border-t-2 border-gray-300" />
                    <p className="flex justify-between text-lg font-bold">
                        Total: <span>₹{totalPrice}</span>
                    </p>

                    <p className="text-sm text-gray-600 mt-2 mb-4">
                        *By proceeding, you agree to our terms and conditions.<br />
                        *Your information will be kept confidential and secure.
                    </p>

                    {/* Payment Button */}
                    <button onClick={handleSubmit} className="w-full mt-2 py-3 bg-yellow-500 text-black font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-600 transition">
                        <FaCheckCircle /> Complete Registration & Pay
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default InternshipPayment;