"use client"
import { useState } from "react";

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isPhoneLogin, setIsPhoneLogin] = useState(false);

  const handlePhoneLogin = () => {
    // Placeholder for phone login functionality (e.g., Firebase phone authentication)
    console.log("Logging in with phone number:", phoneNumber);
  };

  const handleGoogleLogin = () => {
    // Placeholder for Google login functionality (e.g., Firebase Google authentication)
    console.log("Logging in with Google");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-80">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        {/* Google Login Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full py-3 mb-4 bg-blue-500 text-white rounded-lg flex justify-center items-center space-x-2 hover:bg-blue-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="bi bi-google"
          >
            <path
              d="M10 2c1.3 0 2.4.4 3.2 1.1l2.3-2.3c-1.3-1.1-3-1.8-5.5-1.8-4.6 0-8.2 3.7-8.2 8.3s3.6 8.3 8.2 8.3c2.7 0 5-1.1 6.8-2.9l-2.3-2.3c-1.2 1.1-2.7 1.7-4.5 1.7-3.5 0-6.4-2.9-6.4-6.4s2.9-6.3 6.4-6.3z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Phone Number Login */}
        <div>
          <button
            onClick={() => setIsPhoneLogin(!isPhoneLogin)}
            className="w-full py-3 mb-4 bg-gray-800 text-white rounded-lg hover:bg-gray-900"
          >
            {isPhoneLogin ? "Cancel Phone Login" : "Login with Phone Number"}
          </button>

          {isPhoneLogin && (
            <div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="w-full p-3 mb-4 border border-gray-300 rounded-lg"
                placeholder="Enter your phone number"
                maxLength="15"
              />
              <button
                onClick={handlePhoneLogin}
                className="w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
              >
                Send OTP
              </button>
            </div>
          )}
        </div>

        {/* Additional Login Options */}
        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            Or <a href="#" className="text-blue-500 hover:underline">Sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
