import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { loginUser } from "../../slice/userSlice";
import AppLayout from "../layout/AppLayout";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/users");
      const users = await response.json();

      const user = users.find(
        (u: any) => u.username === username && u.password === password,
      );

      if (user) {
        // ✅ Save to Redux + localStorage first
        dispatch(loginUser(user));

        toast.success(`Login successful! Welcome ${username}`, {
          position: "bottom-right",
        });

        // ✅ Then navigate based on role
        if (user.role === "admin") {
          navigate("/admin/dashboard", { replace: true });
        } else {
          navigate("/profile", { replace: true });
        }
      } else {
        toast.error("Invalid username or password", {
          position: "bottom-right",
        });
      }
    } catch (error) {
      toast.error("Error connecting to server", {
        position: "bottom-right",
      });
    }
  };

  return (
    <AppLayout>
      <div className="flex pt-15 items-center justify-center h-[75%] text-black">
        <form
          onSubmit={handleLogin}
          className="p-8 bg-white rounded shadow-md w-96 text-black"
        >
          <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 mb-4 border rounded text-black"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 mb-4 border rounded text-black"
          />
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
          >
            Login
          </button>
          <div className="p-4 gap-2 flex flex-col justify-center items-center">
            <span>Haven't registered yet?</span>
            <span>
              <NavLink className={"text-blue-700"} to={"/register"}>
                Register here.
              </NavLink>
            </span>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
