import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const SeeUserData = () => {
  const { id } = useParams(); 
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token"); 
      if (!token) {
        setError("Access Denied. No token provided.");
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get("http://localhost:1000/api/v1/get-user-information", {
          headers: { 
            id, 
            authorization: `Bearer ${token}`
          },
        });
        setUserData(response.data);
      } catch (err) {
        setError(err.response?.data?.message || "Error fetching user data");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchUserData();
    } else {
      setError("Invalid User ID");
      setLoading(false);
    }
  }, [id]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-zinc-900 text-white">
      <div className="w-full max-w-lg bg-zinc-800 p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold text-center mb-4">User Information</h2>

        {loading ? (
          <p className="text-center text-zinc-400">Loading...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <div className="space-y-3">
            <p><span className="font-semibold text-zinc-300">User:</span> {userData.username}</p>
            <p><span className="font-semibold text-zinc-300">Email:</span> {userData.email}</p>
            <p><span className="font-semibold text-zinc-300">Address:</span> {userData.address || "Not provided"}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeeUserData;
