import React, { useState } from "react";
import AppLayout from "../layout/AppLayout";
import { useNavigate, NavLink } from "react-router-dom";
import { addUser } from "../../services/userDb";
import { toast } from "react-toastify";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [birthday, setBirthday] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validation logic remains the same
    if (
      !username ||
      !email ||
      !phone ||
      !location ||
      !birthday ||
      !password ||
      !confirmPassword
    ) {
      setError("All fields are required!");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      // Generate unique ID
      const newUser = {
        id: Date.now().toString(),
        username,
        email,
        phone,
        location,
        birthday,
        password,
      };

      // Save to JSON server
      const savedUser = await addUser(newUser);

      // Store in localStorage for session management
      localStorage.setItem("loggedInUser", JSON.stringify(savedUser));

      toast.success("User registered successfully!", {
        position: "bottom-right",
      });
      navigate("/profile");
    } catch (error) {
      setError("Registration failed. Please try again.");
      console.error("Registration error:", error);
    }
  };

  return (
    <AppLayout>
      <div className="flex items-center justify-center min-h-[80vh]">
        <div className="w-full max-w-lg bg-black rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-white mb-6 text-center">
            Create Your Account
          </h2>

          {error && <p className="text-red-500 mb-2">{error}</p>}

          <form className="flex flex-col gap-5" onSubmit={handleRegister}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="border px-3 py-2 rounded"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border px-3 py-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border px-3 py-2 rounded"
              required
            />
            <input
              type="text"
              placeholder="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="border px-3 py-2 rounded"
              required
            />
            <input
              type="date"
              placeholder="Birthday"
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              className="border px-3 py-2 rounded"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border px-3 py-2 rounded"
              required
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="border px-3 py-2 rounded"
              required
            />

            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
            >
              Register
            </button>
          </form>

          <div className="mt-6 text-sm text-gray-600 text-center">
            Already have an account?{" "}
            <NavLink
              to="/login"
              className="text-blue-600 font-semibold hover:underline"
            >
              Login here
            </NavLink>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
