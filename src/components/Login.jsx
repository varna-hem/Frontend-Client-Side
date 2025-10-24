import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import googleIcon from "../assets/Google icon.png";
import githubIcon from "../assets/github-logo.png";
import Hicon from "../assets/H.png";

function Login() {
  const navigate = useNavigate();

  const [showToast, setShowToast] = useState(false);
  const [showToastSignup, setShowToastSignup] = useState(false);
  const [showToastForgot, setShowToastForgot] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const response = await axios.post("http://localhost:8080/auth/login", {
        email,
        password,
      });

      const { accessToken, refreshToken } = response.data;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

    
      setShowToast(true);

      
      setTimeout(() => {
        setShowToast(false);
        navigate("/Dashboard");
      }, 2000);
    } catch (error) {
      console.error(error);
      alert(
        error.response && error.response.data
          ? error.response.data
          : "Invalid credentials. Login failed. Try again."
      );
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white rounded-xl relative">
    
     

      <div className="text-center mb-8">
        <img
          src={Hicon}
          alt="Hicon"
          className="w-35 h-35 mx-auto mb-3 object-contain"
        />
        <h3 className="text-2xl font-bold text-gray-800">Welcome Back</h3>
        <p className="text-sm text-gray-500">
          Please sign in to continue your relationship
        </p>
      </div>

      <div className="w-full max-w-md p-7 bg-white rounded-xl shadow-2xl space-y-6">
        
        <form className="space-y-3" onSubmit={handleLogin}>
          <label className="block text-left text-md font-medium text-black">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-200"
          />

          <label className="block text-left text-md font-medium text-black">
            Password
          </label>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-indigo-200"
          />

          <div className="flex items-center justify-between text-sm text-gray-600">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="h-4 w-4 text-indigo-500 rounded border-gray-300"
              />
              <span>Remember me</span>
            </label>
            <span
              className="cursor-pointer text-indigo-500 hover:underline"
              onClick={() => setShowToastForgot(true)} >
            <a href="/Forgot">Forgot Password?</a>
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold rounded-lg shadow-md focus:outline-none focus:ring-1 focus:ring-indigo-200"
          >
            Sign In
          </button>
           {showToast && (
        <div className="fixed  top-5 left-1/2 transform -translate-x-1/2 bg-slate-500 text-black px-6 py-3 rounded-md shadow-lg text-md font-medium animate-none">
          Login Successful!
        </div>
      )}
        </form>

       
        <p className="text-center text-sm text-gray-600 mt-2">
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/registration")}
            className="text-indigo-500 font-medium cursor-pointer hover:underline"
          >
            Create Account
          </span>
        </p>

        
        <div className="flex items-center justify-center space-x-2 text-gray-400">
          <span className="h-px w-20 bg-gray-300"></span>
          <span>OR</span>
          <span className="h-px w-20 bg-gray-300"></span>
        </div>

        
        <div className="flex justify-center space-x-4">
          <button className="w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100">
            <img src={googleIcon} alt="Google" className="h-5 w-5" />
            <span className="text-sm font-medium text-gray-700">Google</span>
          </button>
          <button className="w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100">
            <img src={githubIcon} alt="GitHub" className="h-5 w-5" />
            <span className="text-sm font-medium text-gray-700">GitHub</span>
          </button>
        </div>
      </div>

     
      <div className="flex space-x-2 text-sm text-gray-500 mt-4">
        <a href="#" className="hover:underline">
          Privacy Notice
        </a>
        <span>|</span>
        <a href="#" className="hover:underline">
          Terms of Service
        </a>
      </div>
    </div>
  );
}

export default Login;
