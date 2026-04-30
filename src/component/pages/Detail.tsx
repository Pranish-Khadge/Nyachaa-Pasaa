import React, { useEffect, useState } from "react";
import AppLayout from "../layout/AppLayout";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../slice/cartSlice";
import { Heart, ShoppingCart } from "lucide-react";
import { addToFavourite } from "../../slice/favoriteSlice";
import { toast } from "react-toastify";
import FishingHead from "../sections/FishingHead";
import { PiKeyReturn } from "react-icons/pi";
import Counter from "../sections/Counter";

export default function Detail() {
  const param = useParams(); // get product id from URL
  const [data, setData] = useState<any>(null); // store fetched product
  const [quantity, setQuantity] = useState(1);
  const [isFavourite, setIsFavourite] = useState(false);
  const [isCart, setIsCart] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Fetch product by ID from json-server
  useEffect(() => {
    fetch(`http://localhost:5000/products/${param.id}`)
      .then((res) => res.json())
      .then((product) => setData(product))
      .catch((err) => console.error("Error fetching product:", err));
  }, [param.id]);

  if (!data) return <div>Loading...</div>; // show loading while fetching

  const total = Number(data.price) * quantity;

  const handleGoBack = () => navigate(-1);

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        ...data,
        price: Number(data.price),
        quantity,
        total,
      }),
    );
    setIsCart(true);
    setIsOpen(false);
    toast.success("Added to cart , Click here to see", {
      position: "bottom-right",
      onClick: () => navigate("/fishing/detail/cart"),
    });
  };

  const handleAddToFavourite = () => {
    dispatch(addToFavourite(data));
    setIsFavourite(true);
    toast.success("Added to favourite, Click here to see", {
      position: "bottom-right",
      onClick: () => navigate("/fishing/favourite/"),
    });
  };

  return (
    <AppLayout>
      <div className="max-w-[1380px] mx-auto px-4">
        <FishingHead text="Fishing Zone" />

        <div className="main max-w-[1380px] pt-20 h-40vh flex justify-between gap-8">
          <div className="picture flex-6 flex flex-col">
            <img src={data.image} alt={data.name} />
          </div>

          <div className="description text-center flex-6 flex flex-col border-3">
            <button onClick={handleGoBack}>
              <PiKeyReturn className="h-10 w-10 cursor-pointer" />
            </button>

            <h2 className="title text-5xl flex justify-center py-10">
              {data.name}
            </h2>

            <div className="details px-4 flex-5 font-bold text-justify">
              {data.descrption}
            </div>
            <div className="cost flex-1 py-10 font-bold">
              Price: {data.price}
            </div>

            <div className="action py-5 flex items-center justify-center gap-3 flex-2">
              <button
                onClick={() => setIsOpen(true)}
                className="btn cart text-white"
              >
                <ShoppingCart
                  className={isCart ? "text-white-500" : "text-gray-500"}
                />
              </button>

              <button className="btn" onClick={handleAddToFavourite}>
                <Heart
                  className={
                    isFavourite ? "text-red-500 fill-red-500" : "text-gray-500"
                  }
                />
              </button>
            </div>
          </div>
        </div>

        {isOpen && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-ocean w-[90%] max-w-md rounded-2xl shadow-xl p-6 relative">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
              >
                ✖
              </button>

              <h2 className="text-xl text-center font-bold mb-4 text-WHITE">
                Add to Cart
              </h2>

              <div className="space-y-4">
                <div className="flex flex-col gap-5 p-5 border-b">
                  <div className="flex justify-between">
                    <span className="capitalize">{data.name}</span>
                    <span>Price: {data.price}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Quantity</span>
                    <Counter onChange={setQuantity} />
                  </div>
                </div>
                <div className="flex px-5 justify-between">
                  <span>Total</span>
                  <span>{total}</span>
                </div>
              </div>

              <button
                className="mt-6 w-full bg-white text-black py-2 rounded-lg hover:border-2"
                onClick={handleAddToCart}
              >
                Add to cart
              </button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
