import React, { useState } from "react";
import { loginApi } from "../services/login";
import  {useContext} from "react";
import { EmployeeContext } from "../context/EmployeeContext";
import { Link, useNavigate } from "react-router-dom";
const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
    const navigate = useNavigate(); // for routing after login
  const { setRole } = useContext(EmployeeContext);

  const handleSubmit = async (e) => {
  e.preventDefault(); 

  const payload = { username, password };

  try {
    const response = await loginApi(payload);
    sessionStorage.setItem("userData", JSON.stringify(response)); 
        setRole(response.role); // ✅ update context immediately
    navigate("/employees");
  } catch (error) {
    console.error("Login failed:", error);
    alert("Invalid username or password");

  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-gray-400 text-sm font-bold mb-2">
              Username
            </label>
            <input
              type="text"
              id="username"
              className="shadow appearance-none border border-gray-700 rounded w-full py-2 px-3 bg-gray-700 text-white leading-tight focus:outline-none focus:shadow-outline"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="password" className="block text-gray-400 text-sm font-bold mb-2">
              Password
            </label>
            <input
              type="password"
              id="password"
              className="shadow appearance-none border border-gray-700 rounded w-full py-2 px-3 bg-gray-700 text-white mb-3 leading-tight focus:outline-none focus:shadow-outline"
              placeholder="********"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-between">
            <button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded focus:outline-none focus:shadow-outline transition-colors"
            >
              Login
            </button>
            <Link
              to="/register"
              className="inline-block align-baseline font-bold text-sm text-purple-400 hover:text-purple-300 transition-colors"
            >
              Register
            </Link>
          </div>
        </form>
        <div className="mt-6 text-center">
          <Link
            to="/forgot-password"
            className="text-sm text-gray-400 hover:text-purple-400 transition-colors"
          >
            Forgot Password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
