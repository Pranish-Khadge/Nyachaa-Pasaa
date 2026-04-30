import React, { useState } from "react";
import AppLayout from "../layout/AppLayout";
import {
  clearCart,
  removeFromCart,
  updateQuantity,
} from "../../slice/cartSlice";
import { useSelector } from "react-redux";
import type { RootState } from "../../store";
import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import type { Product } from "../../itemTypes";
import FishingHead from "../sections/FishingHead";
import { FaRegTrashCan } from "react-icons/fa6";
import { PiKeyReturn } from "react-icons/pi";
import PrimaryButton from "../PrimaryButton";
import { toast } from "react-toastify";
import { qrImg } from "../../img";
import axios from "axios";

export default function Cart() {
  const cart = useSelector((state: RootState) => state.cart.items);
  const currentUser = useSelector((state: RootState) => state.user.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const [qr, openQr] = useState(false);

  const [itemToDelete, setItemToDelete] = useState<Product | null>(null);

  const [clearCartConfirm, setClearCartConfirm] = useState(false);

  const [payment, setPayment] = useState(false);

  const grandTotal = cart.reduce((acc, item) => {
    const qty = item.quantity ?? 1;
    return acc + item.price * qty;
  }, 0);

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleDelete = (item: Product) => {
    dispatch(removeFromCart(+item.id));
    toast.success("Item removed", { position: "bottom-right" });
  };

  const handleClear = () => {
    dispatch(clearCart());
    toast.success("Cart cleared", { position: "bottom-right" });
  };

  const handleOrder = async () => {
    if (!currentUser) {
      toast.error("You must be logged in to place an order");
      navigate("/login");
      return;
    }

    const newOrder = {
      id: Date.now(),
      username: currentUser.username,
      userId: currentUser.id,
      items: cart,
      total: grandTotal,
      date: new Date().toISOString(),
      status: "pending",
    };

    try {
      await axios.post("http://localhost:5000/order", newOrder);
      toast.success("Order placed successfully!");
      dispatch(clearCart());
      setPayment(false);
      navigate("/"); // redirect after order
    } catch (err) {
      console.error(err);
      toast.error("Failed to place order");
    }
  };

  return (
    <>
      <AppLayout>
        <div className="max-w-[1380px] mx-auto px-4">
          <FishingHead text="Fishing bowl " />
          <div className="main pt-10">
            {cart.length === 0 ? (
              <div>
                <button onClick={handleGoBack}>
                  <PiKeyReturn className="h-10 w-10 cursor-pointer" size={5} />
                </button>
                <p className="pt-10 text-xl text-center">The cart is empty</p>
              </div>
            ) : (
              <div>
                <button onClick={handleGoBack}>
                  <PiKeyReturn className="h-10 w-10 cursor-pointer" size={5} />
                </button>
                <table className="min-w-full table-fixed divide-y divide-gray-200 ">
                  <thead className="bg-gray-100 ">
                    <tr className="text-black font-extralight">
                      <th className="px-6 py-3 text-center  text-xl font-medium uppercase tracking-wider">
                        Fish
                      </th>
                      <th className="px-6 py-3 text-center text-xl  font-medium uppercase tracking-wider">
                        Order Detail
                      </th>
                      <th className="px-6 py-3 text-center text-xl  font-medium uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {cart.map((item) => (
                      <tr className="border-b-black" key={item.id}>
                        <td className="px-4 py-4 text-center text-sm font-semibold flex flex-col gap-4 text-white ">
                          <img
                            src={item.image}
                            className="h-32 w-32 object-cover mx-auto"
                          />
                          <div>
                            <div> {item.name}</div>
                            {item.price}/piece
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-white ">
                          <div className="flex flex-col">
                            <div className="flex justify-center gap-3">
                              <button
                                className="px-2 py-1 text-black font-extrabold bg-gray-200 rounded"
                                onClick={() =>
                                  dispatch(
                                    updateQuantity({
                                      id: item.id,
                                      qty: Math.max(
                                        1,
                                        (item.quantity ?? 1) - 1,
                                      ),
                                    }),
                                  )
                                }
                              >
                                -
                              </button>
                              <div className="font-extrabold flex items-center px-2 text-center border">
                                {item.quantity}
                              </div>
                              <button
                                className="px-2 py-1 text-black font-bold bg-gray-200 rounded"
                                onClick={() =>
                                  dispatch(
                                    updateQuantity({
                                      id: item.id,
                                      qty: (item.quantity ?? 1) + 1,
                                    }),
                                  )
                                }
                              >
                                +
                              </button>
                            </div>
                            <div className="text-xl text-center font-semibold mt-2">
                              Total: {item.total}
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm text-gray-800 ">
                          <div className="flex justify-center item-center gap-5">
                            <div className="flex justify-center items-center">
                              <button
                                className=" px-6 py-2 bg-ocean text-white rounded hover:bg-green-600"
                                onClick={() => setPayment(true)}
                              >
                                Order Now
                              </button>
                            </div>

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
              </div>
            )}

            {/* Buttons */}
            {cart.length > 0 && (
              <div className="ac-btn text-black p-15 flex justify-end gap-5">
                <PrimaryButton
                  text="Clear cart"
                  onClick={() => setClearCartConfirm(true)} // 🔹 NEW CONFIRM
                />
              </div>
            )}
          </div>

          {/* Confirm Delete Item */}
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

          {/* Confirm Clear Cart */}
          {clearCartConfirm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
              <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-xl p-6 relative">
                <button
                  onClick={() => setClearCartConfirm(false)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                >
                  ✖
                </button>

                <h2 className="text-xl text-center font-bold mb-4 text-gray-800">
                  Clear entire cart?
                </h2>

                <div className="flex gap-4 justify-center">
                  <PrimaryButton
                    text="Yes"
                    onClick={() => {
                      handleClear();
                      setClearCartConfirm(false);
                    }}
                  />
                  <PrimaryButton
                    text="No"
                    onClick={() => setClearCartConfirm(false)}
                  />
                </div>
              </div>
            </div>
          )}

          {payment && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
              <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl p-8 relative text-center flex flex-col gap-5">
                <button
                  onClick={() => setPayment(false)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                >
                  ✖
                </button>
                <h2 className="text-lg font-bold mb-2 text-gray-500">
                  Order Confirmation
                </h2>

                <button
                  className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  onClick={handleOrder}
                >
                  Confirm Request
                </button>
              </div>
            </div>
          )}

          {/* qr Modal */}
          {qr && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
              <div className="bg-white w-[90%] max-w-md rounded-2xl shadow-2xl p-8 relative">
                <button
                  onClick={() => openQr(false)}
                  className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
                >
                  ✖
                </button>

                <h2 className="text-center text-2xl font-bold mb-6 text-gray-800">
                  Checkout
                </h2>

                <div className="text-center text-xl font-semibold text-gray-700">
                  Total:{" "}
                  <span className="text-green-600">Rs. {grandTotal}</span>
                </div>

                <div className="flex justify-center mt-6">
                  <img
                    src={qrImg}
                    alt="QR Code qr"
                    className="w-56 h-56 object-contain rounded-lg shadow-md border border-gray-200"
                  />
                </div>

                <p className="text-center text-sm text-gray-500 mt-4">
                  Scan the QR code above to complete your qr.
                </p>
              </div>
            </div>
          )}
        </div>
      </AppLayout>
    </>
  );
}
