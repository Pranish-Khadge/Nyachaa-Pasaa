import React, { useEffect, useState } from "react";
import AppLayout from "../layout/AppLayout";
import { FaPhoneAlt, FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
import { TbTruckDelivery } from "react-icons/tb";
import { BsCake2 } from "react-icons/bs";
import { NavLink, useNavigate } from "react-router-dom";
import PrimaryButton from "../PrimaryButton";
import { toast } from "react-toastify";
import axios from "axios";

export default function Profile() {
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [orderPopup, setOrderPopup] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("adminLoggedIn");
    toast.success("Logged out successfully");
    navigate("/login");
  };

  // Fetch logged-in user
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const parsedUser = JSON.parse(loggedInUser);
      setUser(parsedUser);

      // Fetch that user's orders
      axios
        .get(`http://localhost:5000/order?userId=${parsedUser.id}`)
        .then((res) => setOrders(res.data))
        .catch((err) => console.error("Error fetching orders:", err));
    }
  }, []);

  return (
    <AppLayout>
      <div className="space-y-12">
        <h1 className="title text-center font-bold text-white p-10">Profile</h1>

        <div className="user-area flex">
          <div className="details flex-10 flex flex-col gap-10">
            {user ? (
              <>
                <div className="grid grid-cols-2 gap-10 text-2xl text-center">
                  <div className="flex items-center gap-4 justify-center">
                    <FaUser size={20} /> {user.username}
                  </div>
                  <div className="flex items-center gap-4 justify-center">
                    <BsCake2 size={20} />
                    {user.birthday || "N/A"}
                  </div>
                  <div className="flex items-center gap-4 justify-center">
                    <FaPhoneAlt size={20} />
                    {user.phone || "N/A"}
                  </div>
                  <div className="flex items-center gap-4 justify-center">
                    <MdEmail size={20} /> {user.email || "N/A"}
                  </div>
                  <div className="flex items-center gap-4 justify-center">
                    <IoLocationSharp size={30} />
                    {user.location || "N/A"}
                  </div>
                  <div className="flex items-center gap-4 justify-center">
                    <button
                      onClick={() => setOrderPopup(true)}
                      className="flex gap-4"
                    >
                      <TbTruckDelivery size={30} />
                      Order
                    </button>
                  </div>
                </div>

                <div className="flex justify-center">
                  <PrimaryButton text="Logout" onClick={handleLogout} />
                </div>
              </>
            ) : (
              <div className="flex justify-center">
                <NavLink to="/login">
                  <button className="btn w-fit bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Login
                  </button>
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Orders Popup */}
      {orderPopup && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white w-[95%] max-w-2xl rounded-2xl shadow-2xl p-8 relative text-center flex flex-col gap-5">
            <button
              onClick={() => setOrderPopup(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              ✖
            </button>
            <h2 className="text-lg font-bold mb-4 text-gray-700">
              Your Orders
            </h2>

            {orders.length === 0 ? (
              <p className="text-gray-600">No orders found.</p>
            ) : (
              <div className="space-y-4 max-h-[60vh] overflow-y-auto text-left ">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border p-4 rounded-lg shadow-sm bg-gray-50"
                  >
                    <div className="mt-3 space-y-2">
                      {order.items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 border-b pb-2"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-12 h-12 rounded object-cover"
                          />
                          <div>
                            <p className="font-semibold text-black">
                              {item.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {item.quantity} × Rs.{item.price} = Rs.
                              {item.total}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="font-bold mt-2 text-black">
                      Total: Rs.{order.total}
                    </p>
                    <p className="font-semibold text-black">
                      Order status:
                      <span
                        className={`${
                          order.status === "completed"
                            ? "text-green-600"
                            : order.status === "pending"
                            ? "text-yellow-600"
                            : "text-red-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </AppLayout>
  );
}
