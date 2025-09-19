import React, { useEffect, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

const GetInTouch = () => {
    const navigate = useNavigate();
    useEffect(() => {
        document.body.style.zoom = "72%"; // Auto zoom out when the page loads
    }, []);

    const location = useLocation();
    const selectedPlan = location.state?.selectedPlan || {
        name: "Custom",
        price: 2000,
        features: { documentation: false, presentation: false, sourceCode: false },
    };

    const [selectedServices, setSelectedServices] = useState(
        location.state?.selectedServices || selectedPlan.features
    );
    const [phoneNumber, setPhoneNumber] = useState("");
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        city: "",
        state: "Select State/UT",
        projectTitle: "",
        projectDescription: "",
        completedByDate: "",
        file: null,
    });
    const [hasOngoingProject, setHasOngoingProject] = useState(false);
    const [loadingCheck, setLoadingCheck] = useState(true);

    useEffect(() => {
      const checkOngoingProjects = async () => {
        try {
          const token = localStorage.getItem('token');
          if (!token) {
            setLoadingCheck(false);
            return;
          }

          const config = {
            headers: { 'x-auth-token': token },
          };
          const res = await axios.get('http://localhost:5000/api/forms/me', config);
          const projects = res.data.filter(form => form.formType === 'Project');
          const ongoing = projects.some(p => p.status !== 'project done and delivered');
          setHasOngoingProject(ongoing);
        } catch (err) {
          console.error('Error checking for ongoing projects:', err);
        } finally {
          setLoadingCheck(false);
        }
      };

      checkOngoingProjects();
    }, []);

    const basePrice = selectedPlan.price;
    const servicePrices = {
        documentation: 500,
        presentation: 500,
        sourceCode: 1000,
    };

    const totalPrice =
        basePrice +
        Object.entries(selectedServices).reduce(
            (sum, [key, value]) => sum + (value ? servicePrices[key] : 0),
            0
        );

    const toggleService = (service) => {
        setSelectedServices((prev) => ({ ...prev, [service]: !prev[service] }));
    };

    const handlePhoneChange = (e) => {
        const input = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
        if (input.length <= 10) setPhoneNumber(input);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFormData((prev) => ({ ...prev, file: e.target.files[0] }));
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

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation Logic
        if (!formData.fullName) {
            toast.error("Please enter your full name.");
            return;
        }
        if (!formData.email) {
            toast.error("Please enter your email.");
            return;
        }
        // Basic email format validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            toast.error("Please enter a valid email address.");
            return;
        }
        if (!phoneNumber) {
            toast.error("Please enter your phone number.");
            return;
        }
        if (phoneNumber.length !== 10) {
            toast.error("Phone number must be 10 digits long.");
            return;
        }
        if (!formData.city) {
            toast.error("Please enter your city.");
            return;
        }
        if (formData.state === "Select State/UT") {
            toast.error("Please select your state/UT.");
            return;
        }
        if (!formData.projectTitle) {
            toast.error("Please enter your project title.");
            return;
        }
        if (!formData.projectDescription) {
            toast.error("Please describe your project.");
            return;
        }
        if (!formData.completedByDate) {
            toast.error("Please enter the completed by date.");
            return;
        }

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            data.append(key, value);
        });
        data.append("phoneNumber", phoneNumber);
        data.append("selectedPlan", JSON.stringify(selectedPlan));
        data.append("selectedServices", JSON.stringify(selectedServices));
        data.append("totalPrice", totalPrice);
        data.append("formType", "getInTouch");

        try {
            const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
            if (!res) {
                toast.error("Razorpay SDK failed to load. Are you online?");
                return;
            }

            const { data: { key } } = await axios.get("http://localhost:5000/api/payments/get-key");

            const orderAmount = totalPrice / 2;
            const result = await axios.post("http://localhost:5000/api/payments/create-order", {
                amount: orderAmount,
            });

            if (!result) {
                toast.error("Server error. Are you online?");
                return;
            }

            const { amount, id: order_id, currency } = result.data;

            const options = {
                key: key,
                amount: amount.toString(),
                currency: currency,
                name: "NXS Solution",
                description: "Test Transaction",
                order_id: order_id,
                handler: async function (response) {
                    const paymentData = {
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_signature: response.razorpay_signature,
                    };

                    const verificationResult = await axios.post("http://localhost:5000/api/payments/verify", paymentData);

                    if (verificationResult.data.success) {
                        toast.success("Payment successful!");
                        // Append payment ID to form data
                        data.append("razorpay_payment_id", response.razorpay_payment_id);

                        // Submit form data after successful payment
                        await axios.post("http://localhost:5000/api/forms/submit", data, {
                            headers: {
                                "Content-Type": "multipart/form-data",
                            },
                        });
                        navigate("/thank-you"); // Redirect to thank you page
                    } else {
                        toast.error(verificationResult.data.message);
                    }
                },
                prefill: {
                    name: formData.fullName,
                    email: formData.email,
                    contact: phoneNumber,
                },
                notes: {
                    address: `${formData.city}, ${formData.state}`,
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
            toast.error("An error occurred. Please try again.");
        }
    };

    return (
        <div className="flex items-center py-[100px] justify-center min-h-screen bg-gray-900">
            <motion.div
                className="max-h-[925px] w-[1500px] max-w-5xl bg-gradient-to-r from-purple-500 to-pink-500 p-8 rounded-xl shadow-lg flex flex-col md:flex-row"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* Form Section */}
                <form onSubmit={handleSubmit} className="flex-1 py-2 px-5 text-white">
                    <h2 className="text-xl font-bold mb-4">Contact Us</h2>
                    <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />
                    <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />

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
                    <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />
                    <select name="state" value={formData.state} onChange={handleChange} className="w-full p-3 rounded-lg mb-3 bg-white text-black relative z-50 max-h-60 overflow-y-auto">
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
                        {/* Add other states here */}
                    </select>

                    {/* Project Description & File Upload */}
                    <h3 className="text-lg font-semibold mt-4 pb-2">Project Description</h3>
                    <input type="text" name="projectTitle" placeholder="Project Title" value={formData.projectTitle} onChange={handleChange} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />
                    <textarea name="projectDescription" placeholder="Describe your project..." value={formData.projectDescription} onChange={handleChange} className="w-full p-3 rounded-lg mb-3 bg-white text-black h-24"></textarea>

                    {/* Fancy Upload Button */}
                    <div>
                        <label htmlFor="fileUpload" className="w-full cursor-pointer flex justify-center items-center py-2 px-5 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition duration-300 ease-in-out transform hover:scale-105">
                            📂 Upload Project Description
                        </label>
                        <input type="file" id="fileUpload" name="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                        {formData.file && <span className="text-sm text-gray-400 ml-2">{formData.file.name}</span>}
                    </div>

                    <label className="block text-white font-semibold mt-4">Completed By Date</label>
                    <input type="date" name="completedByDate" value={formData.completedByDate} onChange={handleChange} className="w-full p-3 rounded-lg mb-3 bg-white text-black" />

                    {/* Additional Services */}
                    <h3 className="text-lg font-semibold mt-4">Additional Services</h3>
                    <div className="mt-2 flex space-x-4">
                        {Object.keys(servicePrices).map((service) => (
                            <label key={service} className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={selectedServices[service]}
                                    onChange={() => toggleService(service)}
                                    className="h-5 w-5"
                                />
                                <span>{service.charAt(0).toUpperCase() + service.slice(1)} (+₹{servicePrices[service]})</span>
                            </label>
                        ))}
                    </div>
                </form>

                {/* Pricing & Payment Section */}
                <div className="flex-1 p-6 bg-white rounded-xl text-black">
                    <h2 className="text-xl font-bold mb-4">Price Breakdown</h2>
                    <p className="flex justify-between mb-2">Base Project Cost: <span>₹{basePrice}</span></p>
                    {Object.entries(selectedServices).map(([key, value]) =>
                        value ? (
                            <p key={key} className="flex justify-between mb-2 capitalize">
                                {key}: <span>+₹{servicePrices[key]}</span>
                            </p>
                        ) : null
                    )}
                    <hr className="my-2" />
                    <p className="flex justify-between text-lg font-bold">Total: <span>₹{totalPrice}</span></p>

                    {/* 50% Upfront Payment */}
                    <p className="flex justify-between text-lg font-bold text-blue-600">
                        Pay Now (50% Upfront): <span>₹{totalPrice / 2}</span>
                    </p>

                    {/* 50% Remaining Payment */}
                    <p className="text-sm text-gray-600 mt-2">
                        *We charge <strong>50% upfront</strong>, and the remaining 50% upon project completion.<br />
                        *Maintenance charges will be billed separately based on service requirements.
                    </p>

                    {/* Payment Button */}
                    <button onClick={handleSubmit} disabled={hasOngoingProject || loadingCheck} className="w-full mt-4 py-3 bg-yellow-500 text-black font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-yellow-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed">
                        {loadingCheck ? 'Checking for ongoing projects...' : hasOngoingProject ? 'Ongoing Project Exists' : <><FaCheckCircle /> Proceed to Payment</>}
                    </button>
                    {hasOngoingProject && <p className='text-red-500 text-center mt-2'>You already have a project in progress. Please wait for it to be completed.</p>}
                </div>
            </motion.div>
        </div>
    );
};

export default GetInTouch;