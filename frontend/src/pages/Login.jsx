import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { authActions } from "../components/store/auth";
import { useDispatch } from "react-redux";

const Login = () => {
  const [Values, setValues] = useState({ username: "", password: "" }); 
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const change = (e) => {
    const { name, value } = e.target;
    setValues({ ...Values, [name]: value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      if (Values.username === "" || Values.password === "") {
        alert("All fields are required");
      } else {
        const response = await axios.post("http://localhost:1000/api/v1/login", Values);
        dispatch(authActions.login());
        dispatch(authActions.changeRole(response.data.role));
        localStorage.setItem("id", response.data.id);
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        alert("Login successful!");
        navigate("/profile");
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-zinc-900">
      <div className="bg-zinc-800 p-8 rounded-lg shadow-lg w-full max-w-sm">
        <div className="flex items-center mb-6 space-x-2 text-white">
          <h1 className="text-2xl font-bold text-white">Login</h1>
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
            type="password"
            name="password" 
            placeholder="Password"
            value={Values.password}
            onChange={change}
            className="w-full mb-4 p-2 border rounded-md text-zinc-50 bg-black"
          />
          <button type="submit" className="w-full py-2 bg-zinc-300 hover:bg-zinc-500 hover:text-zinc-300 text-black rounded-md">
            Login
          </button>
        </form>
        <div className="mt-4 text-center">
          <button onClick={() => navigate("/signup")} className="text-white hover:text-zinc-500 mr-4">
            Don't have an account? Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
