import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Hicon from "/src/assets/H.png";
import googleIcon from "/src/assets/Google icon.png";
import githubIcon from "/src/assets/github-logo.png";

function Registration() {
  const navigate = useNavigate();
  const [gender, setGender] = useState("");
  const [customGender, setCustomGender] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white-100">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-10">
        <div className="flex justify-center mb-4">
          <img src={Hicon} alt="Logo" className="w-35 h-25 object-contain" />
        </div>

        <h3 className="text-xl font-bold text-center text-gray-800">
          Welcome To Street Club
        </h3>
        <p className="text-md text-center text-gray-500 mb-6">
          Create an account to meetup with your friends
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="First Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-100"
              required
            />
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Last Name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-100"
              required
            />
          </div>

          <div>
            <label className="block text-sm text-left font-medium text-gray-700 mb-2">
              Gender
            </label>
            <div className="flex flex-wrap items-center gap-4">
              {["Male", "Female", "Other"].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setGender(option.toLowerCase());
                    if (option !== "Other") setCustomGender("");
                  }}
                  className={`px-4 py-2 rounded-sm font-medium border-2 ${
                    gender === option.toLowerCase()
                      ? "bg-grey-50 text-black"
                      : "bg-white text-grey-500 border-gray-300"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            {gender === "other" && (
              <input
                type="text"
                placeholder="Please specify"
                value={customGender}
                onChange={(e) => setCustomGender(e.target.value)}
                className="w-full mt-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-100"
              />
            )}
          </div>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-100"
            required
          />

          <input
            type="password"
            placeholder="Enter your password"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-100"
            required
          />

          <input
            type="tel"
            placeholder="Enter your phone number"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-100"
            required
          />

          <input
            type="date"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-100"
            required
          />

         

          <div className="flex items-center text-sm">
            <input
              type="checkbox"
              className="mr-2 rounded border-gray-300"
              required
            />
            <label>
              I agree with{" "}
              <span className="text-indigo-500 font-medium cursor-pointer">
                privacy policy
              </span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-white font-semibold rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            Register Your Details
          </button>

          <p className="text-center text-sm text-gray-600 mt-3">
            Already have an account?{" "}
            <span
              className="text-indigo-500 font-medium cursor-pointer"
              onClick={() => navigate("/Login")}
            >
              Login
            </span>
          </p>

          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="mx-2 text-sm text-gray-500">
              OR SIGN UP WITH EMAIL
            </span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              className="w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100"
            >
              <img src={googleIcon} alt="Google" className="w-5 h-5" />
              Google
            </button>
            <button
              type="button"
              className="w-1/2 flex items-center justify-center gap-2 border border-gray-300 py-2 rounded-lg hover:bg-gray-100"
            >
              <img src={githubIcon} alt="GitHub" className="w-5 h-5" />
              GitHub
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Registration;
