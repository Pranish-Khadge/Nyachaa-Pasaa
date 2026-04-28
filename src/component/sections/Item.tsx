import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

export default function Item() {
  const [details, setDetails] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setDetails(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-10 mt-10">
      {details.map((detail) => (
        <div
          key={detail.id}
          className="item-list hover:[filter:drop-shadow(0_25px_25px_rgba(59,130,246,0.7))]"
        >
          <NavLink to={`/fishing/detail/${detail.id}`}>
            <div className="fishes flex flex-col items-center pb-6">
              <div className="fis relative group aspect-[16/9] w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover transition duration-300 group-hover:blur-sm"
                  src={detail.image}
                  alt={detail.name}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-5 opacity-0 text-white text-lg font-semibold transition-opacity duration-300 group-hover:opacity-100">
                  Price : {detail.price}
                </div>
              </div>
              <div className="title text-xl pt-5">
                <h4>{detail.name}</h4>
              </div>
            </div>
          </NavLink>
        </div>
      ))}
    </div>
  );
}
