
import { Mail, Lock, Eye ,EyeOff} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export default function Login() {
  const navigate = useNavigate();
  const [showPassword , setShowConfirm] = useState(false)
  return (
    <div className=" flex-col min-h-screen bg-gray-300 flex items-center justify-center p-6">
      
      
      <div className="w-full max-w-5xl bg-white rounded-xl shadow-md overflow-hidden">
        <div className="flex flex-col md:flex-row">
          
          
          <div className="md:w-1/2 bg-gray-100 p-10 flex flex-col justify-between">
            <div>
              <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shadow">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                  alt="illustration"
                  className="w-16"
                />
              </div>

              <h1 className="mt-10 text-2xl font-bold">Brand</h1>
              <p className="text-sm text-gray-500 mt-1">
                By Niyomufasha Alice
              </p>
            </div>

            <p className="text-sm text-gray-500 mt-10">
              ©2024* Brand
            </p>
          </div>

          
          <div className="md:w-1/2 p-10">
            <h2 className="text-xl font-semibold mb-8">Login</h2>

            
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">
                <span className="text-red-500">*</span> Email
              </label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <Mail className="w-4 h-4 text-pink-500 mr-2" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full outline-none text-sm"
                />
              </div>
            </div>

            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">
                <span className="text-red-500">*</span> Password
              </label>
              <div className="flex items-center border rounded-lg px-3 py-2">
                <Lock className="w-4 h-4 text-pink-500 mr-2" />
                <input
                  type={showPassword ?"text":"password"}
                  placeholder="Enter your password"
                  className="w-full outline-none text-sm"
                />
          {
           showPassword ? (
            <EyeOff onClick={()=> setShowConfirm(false)} className="w-8 h-8 text-gray-400 cursor-pointer"/>
           ):
           (<Eye onClick ={()=> setShowConfirm(true)} className="w-8 h-8 text-gray-400 cursor-pointer" /> )
          }

                  
              </div>
            </div>

            
            <div className="mb-6">
              <a href="#" className="text-sm font-medium border-b">
                Forgot Password?
              </a>
            </div>

            
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg flex items-center gap-2">
              LOGIN
            </button>
          </div>
        </div>
      </div>

      
      <div className=" md:w-[50px] pt-10 lg:w-[1000px]">
        <div className="bg-white rounded-xl shadow-md p-6 flex justify-between items-center">
          <div>
            <h3 className="font-semibold">New Here?</h3>
            <p className="text-sm text-gray-500">Create an account</p>
          </div>

          
          <button  onClick={() => navigate("/register")} className="border px-6 py-2 rounded-lg hover:bg-gray-100">
            Register Here →
          </button>
        </div>
      </div>

    </div>
  );
}