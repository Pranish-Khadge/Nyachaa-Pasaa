import React, { useState } from "react";

export default function Counter({ onChange }) {
  const [count, setCount] = useState(1);

  const handleIncrement = () => {
    const newCount = count + 1;
    setCount(newCount);
    onChange(newCount);
  };

  const handleDecrement = () => {
    if (count > 1) {
      const newCount = count - 1;
      setCount(newCount);
      onChange(newCount);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <button
        onClick={handleDecrement}
        className="px-2 py-1 text-black font-extrabold bg-gray-300 rounded hover:bg-gray-400"
      >
        –
      </button>
      <span className="text-xl font-bold">{count}</span>
      <button
        onClick={handleIncrement}
        className="px-2 py-1 text-black font-extrabold bg-gray-300 rounded hover:bg-gray-400"
      >
        +
      </button>
    </div>
  );
}
