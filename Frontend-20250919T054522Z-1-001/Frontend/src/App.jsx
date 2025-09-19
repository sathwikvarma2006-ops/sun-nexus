import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home/Home';
import Footer from './components/Footer';
import ScrollUp from './components/ScrollUp';
import GetInTouch from './pages/GetInTouch/GetInTouch';
import Projects from './pages/Projects/Projects';
import GrowWithUs from './pages/GrowWithUs/GrowWithUs';
import AboutUs from './pages/AboutUs/AboutUs';
import Internship from './pages/Internship/Internship';
import InternshipPayment from './pages/Internship/InternshipPayment';
import ThankYou from './pages/ThankYou/ThankYou';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import PrivateRoute from './components/PrivateRoute';
import Dashboard from './pages/Dashboard/Dashboard';
import SetPassword from './pages/Auth/SetPassword';
import AdminLogin from './pages/Auth/AdminLogin';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import AdminRoute from './components/AdminRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  const location = useLocation();
  const isGetInTouchPage = location.pathname === '/get-in-touch';

  useEffect(() => {
    if (isGetInTouchPage) {
      document.body.style.zoom = "75%";  // Apply 75% zoom on "Get In Touch"
    } else {
      document.body.style.zoom = "100%"; // Reset to 100% on other pages
    }
  }, [isGetInTouchPage]); // Runs whenever the page changes

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop /> 
      <Navbar />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
  
      {/* Main content grows to push the footer down */}
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/grow-with-us" element={<GrowWithUs />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/internship" element={<Internship />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/login" element={<Login />} />
          <Route path="/login/admin" element={<AdminLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/set-password" element={<SetPassword />} />

          <Route element={<PrivateRoute />}>
            <Route path="/get-in-touch" element={<GetInTouch />} />
            <Route path="/internship-payment" element={<InternshipPayment />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>

          <Route element={<AdminRoute />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>
        </Routes>

  
      {/* Footer and ScrollUp remain at the bottom */}
      {!isGetInTouchPage && <Footer />}
      {!isGetInTouchPage && <ScrollUp />}
    </div>
  );
  
};

export default App;