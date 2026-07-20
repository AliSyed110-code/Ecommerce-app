import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

type AddressForm = {
  fullName: string;
  phoneNumber: string;
  addressLine: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export default function CheckoutAddress() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [form, setForm] = useState<AddressForm>({
    fullName: "",
    phoneNumber: "",
    addressLine: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

const saveAddress = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await api.post("/addresses/add", { ...form, userId });
    navigate("/checkout");
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Enter Shipping Address</h2>
      {Object.keys(form).map((key) => (
        <input
          key={key}
          name={key}
          type="text"
          value={form[key as keyof AddressForm]}
          onChange={handleChange}
          placeholder={`Enter ${key}`}
          className="w-full p-2 border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary-500 mb-4"
        />
      ))}
      <button
        onClick={saveAddress}
        className="w-full bg-primary-600 text-white py-2 px-4 rounded hover:bg-primary-700 transition duration-200"
      >
        Save Address
      </button>
    </div>
  );
}
