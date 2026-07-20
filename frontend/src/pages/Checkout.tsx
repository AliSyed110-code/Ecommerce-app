import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

type Product = {
  _id: string;
  name: string;
  description: string;
  price: number;
  category?: string;
  imageUrl?: string;
  inStock?: number;
};

type CartItem = {
  productId: Product;
  quantity: number;
};

type Cart = {
  _id: string;
  userId: string;
  items: CartItem[];
  createdAt?: string;
  updatedAt?: string;
};

type Address = {
  _id: string;
  userId: string;
  fullName: string;
  phoneNumber: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  createdAt?: string;
  updatedAt?: string;
};

export default function Checkout() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectAdress, setSelectAddress] = useState<string>("");
  const [cart, setCart] = useState<Cart | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!userId) {
        navigate("/login");
        return;
      }
      try {
        const cartResponse = await api.get<Cart>(`/cart/${userId}`);
        setCart(cartResponse.data);

        const addressResponse = await api.get<Address[]>(
          `/addresses/${userId}`,
        );
        setAddresses(addressResponse.data);
        setSelectAddress(addressResponse.data[0]?._id || "");
      } catch (error) {
        console.error("Error loading checkout data:", error);
      }
    };

    loadData();
  }, [userId]);

  if (!cart) {
    return <div>Loading...</div>;
  }

  const totalPrice = cart.items.reduce(
    (total, item) => total + item.productId.price * item.quantity,
    0,
  );

  const handlePlaceOrder = async () => {
    if (!selectAdress) {
      alert("Please select a shipping address.");
      return;
    }

    const res = await api.post("/orders/place", {
      userId,
      addressId: selectAdress,
      paymentMethod: "COD",
    });
    navigate(`/order-success/${res.data.orderId}`);
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h1 className="text-2xl font-semibold mb-4">Checkout</h1>
      <h2 className="text-xl font-semibold mb-2">Shipping Address</h2>
      {addresses.map((address) => (
        <label key={address._id} className="block mb-2">
          <input
            type="radio"
            name="address"
            value={address._id}
            checked={selectAdress === address._id}
            onChange={() => setSelectAddress(address._id)}
            className="mr-2"
          />
          <strong>{address.fullName}</strong>, {address.addressLine},{" "}
          {address.city}, {address.state}, {address.postalCode},{" "}
          {address.country} - {address.phoneNumber}
        </label>
      ))}
      <h2 className="text-xl font-semibold mb-2">Order Summary</h2>
      <p>Total: ${totalPrice.toFixed(2)}</p>
      <button
        className="mt-4 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition duration-200"
        onClick={() => handlePlaceOrder()}
      >
        Place Order (COD)
      </button>
    </div>
  );
}
