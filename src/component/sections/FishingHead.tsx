import { Heart, Search, ShoppingCart } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";
interface FishHEadPropType {
  text: string;
}

export default function FishingHead({ text }: FishHEadPropType) {
  return (
    <div>
      <div className="top pt-10 flex justify-between items-center  ">
        <div className="title">
          <h1>{text}</h1>
        </div>
        <div className="icon flex gap-8">
          <button className=" pointer">
            <Search color="#ffffff" />
          </button>
          <NavLink to={"/fishing/favourite/"}>
            <Heart />
          </NavLink>
          <NavLink to={"/fishing/detail/cart"}>
            <ShoppingCart />
          </NavLink>
        </div>
      </div>
    </div>
  );
}
