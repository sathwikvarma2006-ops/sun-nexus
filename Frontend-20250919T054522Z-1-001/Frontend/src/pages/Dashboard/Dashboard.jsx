import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { FaCreditCard, FaRocket, FaGraduationCap, FaCheckCircle, FaTimesCircle, FaClock, FaChartLine, FaUser, FaCalendarAlt, FaRupeeSign } from 'react-icons/fa';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [payments, setPayments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          'x-auth-token': token,
        },
      };

      try {
        const [paymentsRes, formsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/payments/me', config),
          axios.get('http://localhost:5000/api/forms/me', config),
        ]);

        setPayments(paymentsRes.data);
        setProjects(formsRes.data.filter(form => form.formType === 'Project'));
        setInternships(formsRes.data.filter(form => form.formType === 'Internship'));
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  // Calculate stats
  const totalPayments = payments.reduce((sum, p) => sum + p.amount, 0);
  const paidPayments = payments.filter(p => p.status === 'paid').length;
  const totalProjects = projects.length;
  const totalInternships = internships.length;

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
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const cardItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const loadingVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear"
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center pt-24">
        <motion.div className="text-center">
          <motion.div
            variants={loadingVariants}
            animate="animate"
            className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4"
          />
          <p className="text-slate-600 text-lg font-medium">Loading your dashboard...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 pt-[120px] pb-12">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-gradient-to-r from-blue-400/10 to-purple-400/10 blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-gradient-to-r from-yellow-400/10 to-orange-400/10 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-r from-indigo-400/5 to-cyan-400/5 blur-3xl"></div>
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Header Section */}
          <motion.div variants={itemVariants} className="mb-10">
            <div className="text-center mb-8">
              <motion.h1 
                className="text-5xl pb-4 md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 mb-4"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Welcome Back, {user?.name || 'User'}!
              </motion.h1>
              <p className="text-slate-600 text-xl max-w-2xl mx-auto ">
                Track your payments, projects, and internships.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <motion.div 
                variants={cardItemVariants}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm font-medium">Total Payments</p>
                    <p className="text-3xl font-bold text-slate-800 flex items-center">
                      <FaRupeeSign className="text-2xl mr-1" />
                      {totalPayments.toLocaleString()}
                    </p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl">
                    <FaCreditCard className="text-white text-xl" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={cardItemVariants}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm font-medium">Successful Payments</p>
                    <p className="text-3xl font-bold text-slate-800">{paidPayments}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-xl">
                    <FaCheckCircle className="text-white text-xl" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={cardItemVariants}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm font-medium">Total Projects</p>
                    <p className="text-3xl font-bold text-slate-800">{totalProjects}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl">
                    <FaRocket className="text-white text-xl" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                variants={cardItemVariants}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-slate-500 text-sm font-medium">Internships</p>
                    <p className="text-3xl font-bold text-slate-800">{totalInternships}</p>
                  </div>
                  <div className="p-3 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-xl">
                    <FaGraduationCap className="text-white text-xl" />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Payments Section */}
          <motion.div variants={itemVariants} className="mb-12">
            <motion.div 
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden"
              whileHover={{ shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-8 border-b border-slate-200 bg-gradient-to-r from-green-50 to-emerald-50">
                <motion.h2 
                  className="text-3xl font-bold text-slate-800 flex items-center"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-2 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl mr-4">
                    <FaCreditCard className="text-white text-xl" />
                  </div>
                  Payment History
                </motion.h2>
                <p className="text-slate-600 mt-2">Track all your payment transactions</p>
              </div>

              <div className="p-8">
                {payments.length > 0 ? (
                  <motion.div 
                    className="space-y-4"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {payments.map((p, index) => (
                      <motion.div 
                        key={p._id} 
                        variants={cardItemVariants}
                        className="bg-gradient-to-r from-slate-50 to-slate-100 p-6 rounded-xl border border-slate-200 hover:border-slate-300 transition-all duration-300"
                        whileHover={{ x: 10, scale: 1.01, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
                        custom={index}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between space-y-4 lg:space-y-0">
                          <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="flex items-center space-x-3">
                              <div className="p-2 bg-blue-100 rounded-lg">
                                <FaCreditCard className="text-blue-600 text-sm" />
                              </div>
                              <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Payment ID</p>
                                <p className="font-semibold text-slate-800">{p.paymentId || 'N/A'}</p>
                              </div>
                            </div>

                            <div className="flex items-center space-x-3">
                              <div className="p-2 bg-orange-100 rounded-lg">
                                {p.formType === 'Project' ? <FaRocket className="text-orange-600 text-sm" /> : <FaGraduationCap className="text-orange-600 text-sm" />}
                              </div>
                              <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wide">For</p>
                                <p className="font-semibold text-slate-800">{p.formType || 'N/A'}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="p-2 bg-purple-100 rounded-lg">
                                <FaRupeeSign className="text-purple-600 text-sm" />
                              </div>
                              <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Amount</p>
                                <p className="font-bold text-slate-800 text-lg">₹{p.amount}</p>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-3">
                              <div className="p-2 bg-indigo-100 rounded-lg">
                                <FaCalendarAlt className="text-indigo-600 text-sm" />
                              </div>
                              <div>
                                <p className="text-xs text-slate-500 uppercase tracking-wide">Date</p>
                                <p className="font-semibold text-slate-800">{new Date(p.createdAt).toLocaleDateString()}</p>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center space-x-4">
                            <span className={`inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${
                              p.status === 'paid' 
                                ? 'bg-green-100 text-green-700 border border-green-200' 
                                : p.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                                : 'bg-red-100 text-red-700 border border-red-200'
                            }`}>
                              {p.status === 'paid' ? (
                                <FaCheckCircle className="mr-2" />
                              ) : p.status === 'pending' ? (
                                <FaClock className="mr-2" />
                              ) : (
                                <FaTimesCircle className="mr-2" />
                              )}
                              {p.status.charAt(0).toUpperCase() + p.status.slice(1)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <div className="p-4 bg-slate-100 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                      <FaCreditCard className="text-slate-400 text-3xl" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-600 mb-2">No Payment History</h3>
                    <p className="text-slate-500">You haven't made any payments yet.</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Projects Section */}
          <motion.div variants={itemVariants} className="mb-12">
            <motion.div 
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden"
              whileHover={{ shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-8 border-b border-slate-200 bg-gradient-to-r from-yellow-50 to-orange-50">
                <motion.h2 
                  className="text-3xl font-bold text-slate-800 flex items-center"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl mr-4">
                    <FaRocket className="text-white text-xl" />
                  </div>
                  Project Requests
                </motion.h2>
                <p className="text-slate-600 mt-2">Manage and track your project submissions</p>
              </div>

              <div className="p-8">
                {projects.length > 0 ? (
                  <motion.div 
                    className="space-y-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {projects.map((p, index) => (
                      <motion.div 
                        key={p._id} 
                        variants={cardItemVariants}
                        className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border border-yellow-200 hover:border-yellow-300 transition-all duration-300"
                        whileHover={{ x: 10, scale: 1.01, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
                        custom={index}
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-slate-800 mb-2">{p.projectTitle}</h3>
                              <p className="text-slate-600 leading-relaxed">{p.projectDescription}</p>
                            </div>
                            <div className="ml-4 text-right">
                              <p className="text-sm text-slate-500">Status</p>
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${p.status === 'requested' ? 'bg-yellow-100 text-yellow-800' : p.status === 'project done and delivered' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                {p.status}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center text-sm text-slate-500 pt-2 border-t border-yellow-200">
                            <FaCalendarAlt className="mr-2" />
                            Requested on {new Date(p.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <div className="p-4 bg-slate-100 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                      <FaRocket className="text-slate-400 text-3xl" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-600 mb-2">No Project Requests</h3>
                    <p className="text-slate-500">You haven't submitted any project requests yet.</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Internships Section */}
          <motion.div variants={itemVariants} className="mb-12">
            <motion.div 
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/20 overflow-hidden"
              whileHover={{ shadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
              transition={{ duration: 0.3 }}
            >
              <div className="p-8 border-b border-slate-200 bg-gradient-to-r from-blue-50 to-indigo-50">
                <motion.h2 
                  className="text-3xl font-bold text-slate-800 flex items-center"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="p-2 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-xl mr-4">
                    <FaGraduationCap className="text-white text-xl" />
                  </div>
                  Internship Applications
                </motion.h2>
                <p className="text-slate-600 mt-2">Track your internship program applications</p>
              </div>

              <div className="p-8">
                {internships.length > 0 ? (
                  <motion.div 
                    className="space-y-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {internships.map((i, index) => (
                      <motion.div 
                        key={i._id} 
                        variants={cardItemVariants}
                        className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200 hover:border-blue-300 transition-all duration-300"
                        whileHover={{ x: 10, scale: 1.01, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
                        custom={index}
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center mb-3">
                                <div className="p-2 bg-blue-100 rounded-lg mr-3">
                                  <FaUser className="text-blue-600 text-sm" />
                                </div>
                                <div>
                                  <p className="text-xs text-slate-500 uppercase tracking-wide">Student Name</p>
                                  <p className="font-semibold text-slate-800 text-lg">{i.primaryStudent.name}</p>
                                </div>
                              </div>
                              <p className="text-slate-600 font-medium">{i.internship?.name || i.selectedPlan}</p>
                            </div>
                            <div className="ml-4 text-right">
                              <p className="text-sm text-slate-500">Status</p>
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                i.internshipStatus === 'Application Request'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : i.internshipStatus === 'Internship Completed'
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {i.internshipStatus}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center text-sm text-slate-500 pt-2 border-t border-blue-200">
                            <FaCalendarAlt className="mr-2" />
                            Applied on {new Date(i.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-16"
                  >
                    <div className="p-4 bg-slate-100 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                      <FaGraduationCap className="text-slate-400 text-3xl" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-600 mb-2">No Internship Applications</h3>
                    <p className="text-slate-500">You haven't applied for any internships yet.</p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;