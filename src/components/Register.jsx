import React, { useState } from "react";
import { User, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  
const navigate = useNavigate(false)
  return (
    <div className=" flex-col min-h-screen bg-gray-300 flex items-center justify-center p-6">
      
      
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-md p-10">
        
        <h2 className="text-xl font-semibold mb-8">
          Register Your Account
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          
          <div>
            <label className="block text-sm mb-2">
              <span className="text-red-500">*</span> First Name
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <User className="w-4 h-4 text-pink-500 mr-2" />
              <input
                type="text"
                className="w-full outline-none text-sm"
                placeholder="Enter first name"
              />
            </div>
          </div>

          
          <div>
            <label className="block text-sm mb-2">
              <span className="text-red-500">*</span> Last Name
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <User className="w-4 h-4 text-pink-500 mr-2" />
              <input
                type="text"
                className="w-full outline-none text-sm"
                placeholder="Enter last name"
              />
            </div>
          </div>

          
          <div className="md:col-span-2">
            <label className="block text-sm mb-2">
              <span className="text-red-500">*</span> Username
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <Mail className="w-4 h-4 text-pink-500 mr-2" />
              <input
                type="text"
                className="w-full outline-none text-sm"
                placeholder="Enter username"
              />
            </div>
          </div>

          
          <div>
            <label className="block text-sm mb-2">
              <span className="text-red-500">*</span> Password
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <Lock className="w-4 h-4 text-pink-500 mr-2" />
              <input
                type={showPassword ? "text" : "password"}
                className="w-full outline-none text-sm"
                placeholder="Enter password"
              />
              {showPassword ? (
                <EyeOff
                  onClick={() => setShowPassword(false)}
                  className="w-8 h-8 text-gray-400 cursor-pointer"
                />
              ) : (
                <Eye
                  onClick={() => setShowPassword(true)}
                  className="w-8 h-8 text-gray-400 cursor-pointer"
                />
              )}
            </div>
          </div>

          
          <div>
            <label className="block text-sm mb-2">
              <span className="text-red-500">*</span> Confirm Password
            </label>
            <div className="flex items-center border rounded-lg px-3 py-2">
              <Lock className="w-4 h-4 text-pink-500 mr-2" />
              <input
                type={showConfirm ? "text" : "password"}
                className="w-full outline-none text-sm"
                placeholder="Confirm password"
              />
              {showConfirm ? (
                <EyeOff
                  onClick={() => setShowConfirm(false)}
                  className="w-8 h-8 text-gray-400 cursor-pointer"
                />
              ) : (
                <Eye
                  onClick={() => setShowConfirm(true)}
                  className="w-8 h-8 text-gray-400 cursor-pointer"
                />
              )}
            </div>
          </div>
        </div>

        
        <div className="mt-6 flex items-center gap-2">
          <input type="checkbox" />
          <p className="text-sm">
            I agree to the{" "}
            <span className="text-blue-600 underline cursor-pointer">
              terms and conditions
            </span>
          </p>
        </div>

        
        <div className="mt-6 flex justify-end">
          <button  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2">
            SIGN UP <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      
      <div className=" pt-10 w-[1140px] ">
        <div className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
          <div>
            <h3 className="font-semibold">Already have an account?</h3>
            <p className="text-sm text-gray-500">Go to Login</p>
          </div>

          <button onClick={()=> navigate("/login")} className="border px-6 py-2 rounded-lg hover:bg-gray-100 flex items-center gap-2">
            Login  < ArrowRight  className="w-4 h-4 text-pink-500" />
          </button>
        </div>
      </div>

    </div>
  );
}