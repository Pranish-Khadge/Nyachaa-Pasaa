import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminLayout from "../../layout/AdminLayout";
import { toast } from "react-toastify";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  total: number;
  image: string;
}

interface Order {
  id: number;
  username: string;
  userId: string;
  items: OrderItem[];
  total: number;
  date: string;
  status: string;
}

interface User {
  id: string;
  username: string;
  email?: string;
  phone?: string;
  location?: string;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const fetchDataInterval = async () => {
      await fetchData();
    };

    fetchDataInterval(); // initial fetch

    const interval = setInterval(fetchDataInterval, 5000); // every 5 seconds

    return () => clearInterval(interval); // cleanup
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, usersRes] = await Promise.all([
        axios.get("http://localhost:5000/order"),
        axios.get("http://localhost:5000/users"),
      ]);
      setOrders(ordersRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      toast.error("Failed to fetch orders");
      console.error(error);
    }
  };

  const findUser = (userId: string) => {
    return users.find((u) => u.id === userId);
  };

  // 🔹 Update status
  const updateStatus = async (
    orderId: number,
    newStatus: "pending" | "completed" | "rejected"
  ) => {
    try {
      await axios.patch(`http://localhost:5000/order/${orderId}`, {
        status: newStatus,
      });
      toast.success(`Order ${orderId} marked as ${newStatus}`);

      // ✅ Optimistic update instead of full refetch
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    } catch (error) {
      toast.error("Failed to update status");
      console.error(error);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-white">All Orders</h1>

        {orders.length === 0 ? (
          <p className="text-white">No orders yet.</p>
        ) : (
          <table className="min-w-full border border-gray-200 rounded-xl shadow-lg">
            <thead className="text-black bg-gray-100">
              <tr>
                <th className="py-3 px-4 border">Order ID</th>
                <th className="py-3 px-4 border">User</th>
                <th className="py-3 px-4 border">Items</th>
                <th className="py-3 px-4 border">Total</th>
                <th className="py-3 px-4 border">Date</th>
                <th className="py-3 px-4 border">Status</th>
                <th className="py-3 px-4 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const user = findUser(order.userId);
                return (
                  <tr key={order.id} className="text-center border-t">
                    <td className="py-3 px-4 border">{order.id}</td>
                    <td className="py-3 px-4 border">
                      <div className="font-semibold">{order.username}</div>
                      {user && (
                        <div className="text-sm text-white">
                          <p>Email: {user.email}</p>
                          <p>Phone: {user.phone}</p>
                          <p>Location: {user.location}</p>
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4 border">
                      {order.items.map((item) => (
                        <div key={item.id} className="mb-2">
                          <p>
                            {item.name} (x{item.quantity}) = Rs.{item.total}
                          </p>
                        </div>
                      ))}
                    </td>
                    <td className="py-3 px-4 border font-bold text-green-600">
                      Rs.{order.total}
                    </td>
                    <td className="py-3 px-4 border">
                      {new Date(order.date).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 border">{order.status}</td>
                    <td className="py-3 px-4 border">
                      {order.status === "pending" ? (
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => updateStatus(order.id, "completed")}
                            className="px-3 py-1 bg-green-700 text-white rounded hover:bg-green-600"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => updateStatus(order.id, "rejected")}
                            className="px-3 py-1 bg-red-700 text-white rounded hover:bg-red-600"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="font-semibold text-gray-700">
                          {order.status}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
