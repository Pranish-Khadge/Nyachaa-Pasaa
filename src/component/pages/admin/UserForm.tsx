import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, updateUser } from "../../../services/userDb";
import { toast } from "react-toastify";
import AdminLayout from "../../layout/AdminLayout";
import ReturnBtn from "../../buttons/ReturnBtn";

function UserForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [data, setData] = useState({
    username: "",
    email: "",
    location: "",
    phone: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  useEffect(() => {
    if (id) {
      getUserById(id).then((response) => {
        setData({
          username: response.username,
          email: response.email,
          location: response.location,
          phone: response.phone,
        });
      });
    }
  }, [id]);

  const handleSubmit = () => {
    let hasError = false;

    if (data.username.trim() === "") {
      toast.error("Username is Required!", { position: "bottom-right" });
      hasError = true;
    }
    if (data.email.trim() === "") {
      toast.error("Email is Required!", { position: "bottom-right" });
      hasError = true;
    }
    if (data.location.trim() === "") {
      toast.error("User Address is Required!", { position: "bottom-right" });
      hasError = true;
    }
    if (data.phone.trim() === "") {
      toast.error("Contact Number is Required!", { position: "bottom-right" });
      hasError = true;
    }

    if (!hasError) {
      if (id) {
        updateUser(id, data)
          .then(() => {
            navigate("/admin/user");
            toast.success("Edited Successfully", {
              position: "bottom-right",
            });
          })
          .catch((error) => console.log(error));
      }
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-md p-8">
        <div className="mb-6 text-center">
          {id ? (
            <h2 className="text-2xl font-bold text-gray-800">Edit User</h2>
          ) : (
            <h2 className="text-2xl font-bold text-gray-800">Create User</h2>
          )}
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              placeholder="username"
              className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-3 text-gray-800 placeholder-gray-400"
              name="username"
              value={data.username}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Eg. salivmrj@gmail.com"
              className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-3 text-gray-800 placeholder-gray-400"
              name="email"
              value={data.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              User Address
            </label>
            <input
              type="text"
              placeholder="Eg. Kirtipur"
              className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-3 text-gray-800 placeholder-gray-400"
              name="location"
              value={data.location}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Contact Number
            </label>
            <input
              type="text"
              placeholder="Eg. +977 9866445340"
              className="w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 p-3 text-gray-800 placeholder-gray-400"
              name="phone"
              value={data.phone}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-between items-center pt-4">
            <ReturnBtn />
            <button
              onClick={handleSubmit}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-ocean transition duration-200 font-medium shadow-sm"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default UserForm;
