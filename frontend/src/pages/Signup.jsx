import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [Values, setValues] = useState({ username: "", email: "", password: "", address: "" });
  const navigate = useNavigate();

  const change = (e) => {
    const { name, value } = e.target; 
    setValues({ ...Values, [name]: value }); 
  };

  const submit = async (e) => {
    e.preventDefault(); 
    try {
      if (Values.username === "" || Values.email === "" || Values.password === "" || Values.address === "") {
        alert("All Fields are required");
      } else {
        const response = await axios.post("http://localhost:1000/api/v1/sign-up", Values);
        alert("Signup successful! Please login to proceed");
        navigate("/login");
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-zinc-900">
      <div className="bg-zinc-800 p-8 rounded-lg shadow-lg w-full max-w-sm">
        <div className="flex items-center mb-6 space-x-2 text-white">
          <h1 className="text-2xl font-bold text-white">Sign Up</h1>
        </div>
        <form onSubmit={submit}>
          <input
            type="text"
            name="username" 
            placeholder="Username"
            value={Values.username}
            onChange={change}
            className="w-full mb-4 p-2 rounded-md text-zinc-50 bg-black"
          />
          <input
            type="email"
            name="email" 
            placeholder="Email"
            value={Values.email}
            onChange={change}
            className="w-full mb-4 p-2 rounded-md text-zinc-50 bg-black"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={Values.password}
            onChange={change}
            className="w-full mb-4 p-2 border rounded-md text-zinc-50 bg-black"
          />
          <textarea
            name="address" 
            placeholder="Address" 
            value={Values.address}
            onChange={change}
            className="w-full mb-4 p-3 h-24 border rounded-md text-zinc-50 bg-black resize-none"
          />
          <button type="submit" className="w-full py-2 bg-zinc-300 hover:bg-zinc-500 hover:text-zinc-300 text-black rounded-md">
            Sign Up
          </button>
        </form>
        <div className="mt-4 text-center">
          <button onClick={() => navigate("/login")} className="text-white hover:text-zinc-500">
            Already a user? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default Signup;