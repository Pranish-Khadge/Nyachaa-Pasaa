import React, { useEffect, useState } from "react";

const FishRow = () => {
  const [details, setDetails] = useState<any[]>([]); // products
  const [editId, setEditId] = useState<string | null>(null); // which row is editing
  const [form, setForm] = useState<any>({}); // temporary edit values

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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (id: string) => {
    try {
      // update backend
      await fetch(`http://localhost:5000/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      // update local state
      setDetails((prev) => prev.map((item) => (item.id === id ? form : item)));
      setEditId(null);
    } catch (error) {
      console.error("Failed to save", error);
    }
  };

  return (
    <>
      {details.map((detail) => (
        <tr key={detail.id} className="border-b">
          <td className="px-4 py-3 w-full text-center flex text-xs font-medium text-white tracking-wider">
            <img className="h-32 w-32" src={detail.image} alt={detail.name} />
            <div className="text-justify px-8 flex flex-col gap-2 w-full">
              {editId === detail.id ? (
                <>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="text-white p-1 rounded w-full"
                  />
                  <textarea
                    name="descrption"
                    value={form.descrption}
                    onChange={handleChange}
                    rows={4} // fixed to 5 lines
                    className="w-full px-3 py-1 rounded resize-none overflow-hidden"
                    placeholder="Enter description..."
                  />
                </>
              ) : (
                <>
                  <div>Name: {detail.name}</div>
                  <div className="w-full">Description: {detail.descrption}</div>
                </>
              )}
            </div>
          </td>
          <td className="px-6 py-3 text-center text-xs font-medium text-white tracking-wider">
            {editId === detail.id ? (
              <input
                type="number"
                name="quantity"
                value={form.quantity || 0}
                onChange={handleChange}
                className="text-white p-1 rounded w-16"
              />
            ) : (
              detail.quantity || 0
            )}
          </td>
          <td className="px-6 py-3 text-center text-xs font-medium text-white tracking-wider">
            {editId === detail.id ? (
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                className="text-white p-1 rounded w-10 resize-none overflow-hidden 
             [&::-webkit-outer-spin-button]:appearance-none 
             [&::-webkit-inner-spin-button]:appearance-none 
             "
              />
            ) : (
              detail.price
            )}
          </td>
          <td className="px-6 py-3">
            {editId === detail.id ? (
              <button
                onClick={() => handleSave(detail.id)}
                className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Save
              </button>
            ) : (
              <button
                onClick={() => handleEdit(detail)}
                className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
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
