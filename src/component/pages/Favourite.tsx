import React, { useState } from "react";
import AppLayout from "../layout/AppLayout";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import type { RootState } from "../../store";
import { removeFromFavourite, clearFavourite } from "../../slice/favoriteSlice";
import type { Product } from "../../itemTypes";

import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import FishingHead from "../sections/FishingHead";
import { FaRegTrashCan } from "react-icons/fa6";
import { PiKeyReturn } from "react-icons/pi";
import PrimaryButton from "../PrimaryButton";

export default function favourite() {
  const favourite = useSelector((state: RootState) => state.favourite.items);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const [itemToDelete, setItemToDelete] = useState<Product | null>(null);

  const dispatch = useDispatch();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleDelete = (item: Product) => {
    dispatch(removeFromFavourite(+item.id));
    toast.success("Item deleted!", { position: "bottom-right" });
  };

  const handleClearFavourite = () => {
    if (window.confirm("Are you sure you want to clear favourites?")) {
      dispatch(clearFavourite());
      toast.success("Item removed from favourite", {
        position: "bottom-right",
      });
    } else {
    }
  };

  return (
    <div>
      <AppLayout>
        <div className="max-w-[1380px] mx-auto px-4">
          <FishingHead text="Your Favourites" />
          <div className=" py-10 flex flex-col text-center ">
            <button className="" onClick={handleGoBack}>
              <PiKeyReturn className="h-10 w-10 cursor-pointer" size={5} />
            </button>

            <div>
              {favourite.length === 0 ? (
                <div>
                  <div className="pt-10 flex flex-col gap-8 text-center ">
                    <p> No favourite fishes right now!</p>
                  </div>
                </div>
              ) : (
                <table className="min-w-full table-fixed divide-y divide-gray-200 border">
                  <thead className="bg-white">
                    <tr>
                      <th className="px-6 py-3 text-center text-xl font-medium text-black uppercase tracking-wider">
                        Fish
                      </th>
                      <th className="px-6 py-3 text-center text-xl font-medium text-black uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-center text-xl font-medium text-black uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {favourite.map((item) => (
                      <tr>
                        <td className="px-6 py-4 text-sm text-gray-800 bg-gray-100 ">
                          <img
                            src={item.image}
                            className="h-56 w-56 object-center mx-auto"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800 bg-gray-100">
                          {item.price}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800 bg-gray-100">
                          <div className="flex justify-center gap-5">
                            <button
                              className="btn remove text-white"
                              onClick={() => {
                                setItemToDelete(item);
                                setIsOpen(true);
                              }}
                            >
                              <FaRegTrashCan size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {favourite.length > 0 && (
                <div className="ac-btn p-15 flex justify-end gap-5 ">
                  <button onClick={() => handleClearFavourite()}>
                    <PrimaryButton text="Clear list" />
                  </button>
                </div>
              )}
            </div>
          </div>
          {isOpen && itemToDelete && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-xl p-6 relative">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                >
                  ✖
                </button>

                <h2 className="text-xl text-center font-bold mb-4 text-gray-800">
                  Remove this item?
                </h2>

                <div className="flex gap-4 justify-center">
                  <PrimaryButton
                    text="Yes"
                    onClick={() => {
                      handleDelete(itemToDelete);
                      setIsOpen(false);
                      setItemToDelete(null);
                    }}
                  />
                  <PrimaryButton text="No" onClick={() => setIsOpen(false)} />
                </div>
              </div>
            </div>
          )}
        </div>
      </AppLayout>
    </div>
  );
}
