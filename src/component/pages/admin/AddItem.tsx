import React, { useState, type ChangeEvent, type FormEvent } from "react";
import AdminLayout from "../../layout/AdminLayout";
import ReturnBtn from "../../buttons/ReturnBtn";
import { toast } from "react-toastify";

export default function AddItem() {
  const [fish, setFish] = useState({
    name: "",
    descrption: "",
    price: "",
    image: "", // image URL
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFish({ ...fish, [name]: value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const newFish = { ...fish, price: Number(fish.price) };

    try {
      const res = await fetch("http://localhost:5000/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFish),
      });

      if (res.ok) {
        toast.success("Fish added successfully!");
        setFish({ name: "", descrption: "", price: "", image: "" });
      } else {
        toast.error("Failed to add fish.");
      }
    } catch (error) {
      console.error("Error adding fish:", error);
      toast.error("Something went wrong!");
    }
  };

  return (
    <AdminLayout>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5 p-5">
        <div className="flex items-center gap-4">
          <ReturnBtn />
          <h1 className="text-xl font-bold">Add Fish</h1>
        </div>

        <input
          type="text"
          name="name"
          value={fish.name}
          onChange={handleChange}
          placeholder="Fish name"
          className="block w-full rounded-md bg-black px-3 py-2 text-white"
        />

        <input
          type="text"
          name="descrption"
          value={fish.descrption}
          onChange={handleChange}
          placeholder="Description"
          className="block w-full rounded-md bg-black px-3 py-2 text-white"
        />

        <input
          type="number"
          name="price"
          value={fish.price}
          onChange={handleChange}
          placeholder="Price"
          className="block w-full rounded-md bg-black px-3 py-2 text-white"
        />

        <input
          type="text"
          name="image"
          value={fish.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="block w-full rounded-md bg-black px-3 py-2 text-white"
        />

        {fish.image && (
          <div className="h-[200px] w-[200px] overflow-hidden border rounded">
            <img
              src={fish.image}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700"
        >
          Add Fish
        </button>
      </form>
    </AdminLayout>
  );
}
