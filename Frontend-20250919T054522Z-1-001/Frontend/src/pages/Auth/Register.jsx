import { Link, useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';

const Register = () => {
  const { googleLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const { name, email, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      setRegistrationSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  };

  useEffect(() => {
    if (registrationSuccess) {
      setTimeout(() => {
        navigate('/');
      }, 1000);
    }
  }, [registrationSuccess, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-purple-100 to-pink-100 my-[50px]">
      <div className="bg-white shadow-xl rounded-2xl w-full max-w-md p-8">
        {registrationSuccess ? (
          <div className="text-center">
            <h2 className="text-2xl font-bold text-green-600 mb-4">User Registered Successfully!</h2>
            <p>You will be redirected to the home page shortly.</p>
          </div>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Create Account </h1>

            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-600 font-medium mb-1" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  name="name"
                  value={name}
                  onChange={onChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-medium mb-1" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  name="email"
                  value={email}
                  onChange={onChange}
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-600 font-medium mb-1" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  placeholder="Choose a strong password"
                  name="password"
                  value={password}
                  onChange={onChange}
                  minLength="6"
                  required
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition duration-200"
              >
                Register
              </button>
            </form>

            <div className="my-6 text-center text-gray-500">— or —</div>

            <div className="flex justify-center">
              <GoogleLogin
                text="signup_with"
                onSuccess={async (credentialResponse) => {
                  try {
                    const result = await googleLogin(credentialResponse.credential);
                    if (result.needsPassword) {
                        navigate('/set-password', { state: { userData: result.userData } });
                    } else {
                        navigate('/');
                    }
                  } catch (err) {
                    console.error(err);
                  }
                }}
                onError={() => {
                  console.log('Google Register Failed');
                }}
              />
            </div>

            <div className="mt-6 text-center">
              <p className="text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-purple-600 hover:underline font-medium">
                  Log in
                </Link>
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Register;
