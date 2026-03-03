import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Navigate, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [loginData, setData] = useState({
    email: "",
    password: "",
  });

  const [passwordIcon, setPasswordIcon] = useState(false);

  const handleInput = (e) => {
    debugger;
    const { name, value } = e.target;
    setData({ ...loginData, [name]: value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("jwt_token", JSON.stringify("urhiuretgiutrgiurhgiu"));
    navigate("/dashboard");
    // console.log(loginData);
  };
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="bg-white w-95 p-8 rounded-2xl shadow-xl">
        <h2 className="text-4xl font-bold text-center text-gray-800">LOGIN</h2>
        <form className="flex flex-col gap-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              placeholder="enter your email"
              name="email"
              onChange={handleInput}
              value={loginData.email}
              className="w-full px-3 py-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
          <div className="relative">
            <label className="block text-gray-600 mb-1">Password</label>
            <input
              type={passwordIcon ? "text" : "password"}
              placeholder="enter your password"
              name="password"
              onChange={handleInput}
              value={loginData.password}
              className="w-full px-3 py-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <div
              className="p-1 absolute top-12.5 right-7 cursor-pointer flex items-center justify-center 
            "
              onClick={() => setPasswordIcon(!passwordIcon)}
            >
              {passwordIcon ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>
          <button className="mt-2 w-full bg-amber-400 text-white font-semibold py-2 rounded-lg transition duration-200">
            LOGIN
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
