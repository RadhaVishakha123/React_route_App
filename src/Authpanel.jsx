import React, { useState } from "react";

export default function AuthPanel() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="flex h-screen w-full bg-gray-100">
      <div className=" bg-white shadow-lg top-0 left-0 w-full h-full flex  ">
        {/* Sliding content */}
        
          {/* Left Panel (Form) */}
          <div
          className={` w-full p-8 flex flex-col justify-center transition-transform duration-700 ${
            isRegister ? "translate-x-130" : "translate-x-0"
          }`}
        >
            {!isRegister ? (
              <>
                <h2 className="text-2xl font-bold mb-6 text-center ">Login</h2>
                <input
  type="text"
  placeholder="Email"
  className="w-full border-2 border-gray-300 p-2.5 rounded-xl mb-4 bg-gray-50 
             focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300 
            "
/>

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full border-2 border-gray-300 p-2.5 rounded-xl mb-4 bg-gray-50 
             focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                />
                <button className="w-full bg-blue-500 text-white font-semibold py-2.5 rounded-xl 
             shadow-md hover:bg-blue-600 active:scale-95 
             ">
                  Login
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-bold mb-8 text-center">Register</h2>
                <input
                  type="text"
                  placeholder="Name"
                  className="w-full border-2 border-gray-300 p-2.5 rounded-xl mb-4 bg-gray-50 
             focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full border-2 border-gray-300 p-2.5 rounded-xl mb-4 bg-gray-50 
             focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full border-2 border-gray-300 p-2.5 rounded-xl mb-4 bg-gray-50 
             focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                />
                <button className="w-full bg-blue-500 text-white font-semibold py-2.5 rounded-xl 
             shadow-md hover:bg-blue-600 active:scale-95">
                  Register
                </button>
              </>
            )}
          </div>

          {/* Right Panel (Content) */}
          <div
          className={`  transition-transform duration-700 ${
            isRegister ? "-translate-x-full" : "translate-x-0"
          }`}
        >
            {!isRegister ? (
              <>
              <div className=" w-130 h-screen bg-blue-500 text-white p-8 flex flex-col justify-center items-center rounded-l-[15rem]">
                <h2 className="text-xl font-bold mb-4">New here?</h2>
                <p className="mb-4 text-center">
                  Register and join us to explore amazing content!
                </p>
                <button
                  className="bg-white w-30 text-blue-500 p-2 rounded"
                  onClick={() => setIsRegister(true)}
                >
                  Register
                </button>
                </div>
              </>
            ) : (
              <>
              <div className=" w-130 h-screen bg-blue-500 text-white p-8 flex flex-col justify-center items-center rounded-r-[15rem]">
                <h2 className="text-xl font-bold mb-4">Already have an account?</h2>
                <p className="mb-4 text-center">
                  Login now to continue your journey.
                </p>
                <button
                  className="bg-white w-30 text-blue-500 p-2 rounded"
                  onClick={() => setIsRegister(false)}
                >
                  Login
                </button>
              </div>
              </>
            )}
          </div>
        </div>
      </div>
   
  );
}
