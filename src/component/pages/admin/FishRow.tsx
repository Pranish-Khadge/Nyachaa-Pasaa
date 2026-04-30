import React, { useEffect, useState } from "react";

const FishRow = () => {
  const [details, setDetails] = useState<any[]>([]);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState<any>({});

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setDetails(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const handleEdit = (item: any) => {
    setEditId(item.id);
    setForm({ ...item });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (id: string) => {
    try {
      await fetch(`http://localhost:5000/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setDetails((prev) => prev.map((item) => (item.id === id ? form : item)));
      setEditId(null);
    } catch (error) {
      console.error("Failed to save", error);
    }
  };

  return (
    <>
      {details.map((detail) => (
        <tr
          key={detail.id}
          className="border-b border-gray-700 hover:bg-gray-800 transition-colors"
        >
          {/* Fish column — image + info side by side */}
          <td className="px-4 py-3">
            <div className="flex items-start gap-4">
              <img
                className="h-24 w-24 rounded object-cover "
                src={detail.image}
                alt={detail.name}
              />
              <div className="flex flex-col gap-2 text-xs text-white w-full">
                {editId === detail.id ? (
                  <>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      autoCapitalize="words"
                      className="bg-gray-700 text-white p-1 rounded w-fit"
                    />
                    <textarea
                      name="descrption"
                      value={form.descrption}
                      onChange={handleChange}
                      rows={6}
                      className="bg-gray-700 text-white w-full px-3 py-auto rounded resize-none"
                      placeholder="Enter description..."
                    />
                  </>
                ) : (
                  <>
                    <div className="font-semibold">{detail.name}</div>
                    <div className="text-gray-400 break-words">
                      {detail.descrption}
                    </div>
                  </>
                )}
              </div>
            </div>
          </td>

          <td className="px-6 py-3 text-center text-xs text-white">
            {editId === detail.id ? (
              <input
                type="number"
                name="quantity"
                value={form.quantity || 0}
                onChange={handleChange}
                className="bg-gray-700 text-white p-1 rounded w-20 text-center"
              />
            ) : (
              detail.quantity || 0
            )}
          </td>

          <td className="px-6 py-3 text-center text-xs text-white">
            {editId === detail.id ? (
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className="bg-gray-700 text-white p-1 rounded w-20 text-center
                  [&::-webkit-outer-spin-button]:appearance-none
                  [&::-webkit-inner-spin-button]:appearance-none"
              />
            ) : (
              `$${detail.price}`
            )}
          </td>

          <td className="px-6 py-3 text-center">
            {editId === detail.id ? (
              <button
                onClick={() => handleSave(detail.id)}
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-500 text-xs"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => handleEdit(detail)}
                className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-500 text-xs"
              >
                Edit
              </button>
            )}
          </td>
        </tr>
      ))}
    </>
  );
};

export default FishRow;
