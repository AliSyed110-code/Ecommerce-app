import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    imageUrl: "",
    inStock: "",
  });

  const navigate = useNavigate();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post("/products/add", form);
      navigate("/admin/products");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.keys(form).map((key) => {
          const isNumber = key === "price" || key === "inStock";

          return (
            <input
              key={key}
              name={key}
              type={isNumber ? "number" : "text"}
              value={form[key as keyof typeof form]}
              onChange={handleChange}
              placeholder={`Enter ${key}`}
              className="w-full p-2 border border-gray-300 rounded py-2 px-3 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          );
        })}
        <button
          type="submit"
          className="w-full bg-primary-600 text-white py-2 px-4 rounded hover:bg-primary-700 transition duration-200"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
