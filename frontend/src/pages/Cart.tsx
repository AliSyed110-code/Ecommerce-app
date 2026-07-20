/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";
import type { Get_Product_type } from "../admin/type";

type CartItem = {
  productId: Get_Product_type;
  quantity: number;
};

export default function Cart() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const loadCart = async () => {
    if (!userId) {
      setCartItems([]);
      return;
    }
    const response = await api.get(`/cart/${userId}`);
    console.log(response.data, "Cart data");
    setCartItems(response.data.items);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleRemove = async (productId: string) => {
    console.log(userId, productId, "Removing from cart");
    await api.delete("/cart/remove", { data: { userId, productId } });
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    console.log(userId, productId, quantity, "Updating cart item");
    if (quantity === 0) {
      await handleRemove(productId);
      return;
    }
    await api.put("/cart/update", { userId, productId, quantity });
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };
  if (cartItems.length === 0) {
    return <div className="max-w-4xl mx-auto mt-10">Your cart is empty.</div>;
  }

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.productId.price * item.quantity,
    0,
  );

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
      {cartItems.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <div>
          {cartItems.map((item) => (
            <div
              key={item.productId._id}
              className="flex items-center justify-between mb-4"
            >
              <div className="flex items-center">
                <img
                  src={item.productId.imageUrl}
                  alt={item.productId.name}
                  className="w-16 h-16 object-cover mr-4"
                />
                <div>
                  <h3 className="text-lg font-semibold">{item.productId.name}</h3>
                  <p className="text-gray-600">${item.productId.price}</p>
                </div>
              </div>
              <div className="flex items-center">
                <button
                  className="bg-gray-300 text-gray-700 px-2 rounded-l hover:bg-gray-400 transition duration-200"
                  onClick={() =>
                    updateQuantity(item.productId._id, item.quantity - 1)
                  }
                >
                  -
                </button>
                <span className="bg-gray-200 text-gray-700 px-4 py-2">
                  {item.quantity}
                </span>
                <button
                  className="bg-gray-300 text-gray-700 px-2 rounded-r hover:bg-gray-400 transition duration-200"
                  onClick={() =>
                    updateQuantity(item.productId._id, item.quantity + 1)
                  }
                >
                  +
                </button>
                <button
                  className="ml-4 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition duration-200"
                  onClick={() => handleRemove(item.productId._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="text-right font-bold text-xl">
            Total: ${totalPrice.toFixed(2)}
          </div>
          <button
            className="mt-4 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition duration-200"
            onClick={() => navigate("/checkout-address")}
          >
            Proceed to Checkout
          </button>
        </div>
      )}
    </div>
  );
}
