import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import api from "../api/axios";
import type { Update_Product_type } from "./type";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: 0,
    inStock: 0,
    category: "",
    imageUrl: "",
  } as Update_Product_type);

  const allowedFields = [
    "name",
    "description",
    "price",
    "inStock",
    "category",
    "imageUrl",
  ] as (keyof Update_Product_type)[];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products`);
        console.log(response.data, "products");
        const product = response.data.find(
          (p: { _id: string | number }) => String(p._id) === id,
        );

        console.log(product, "productFind");
        if (product) {
          setFormData(product);
        } else {
          console.error("Product not found");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchProduct();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.put(`/products/update/${id}`, formData);
      alert("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Edit Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {allowedFields.map((key) => {
          const isNumber = key === "price" || key === "inStock";

          return (
            <input
              key={key}
              type={isNumber ? "number" : "text"}
              name={key}
              placeholder={`Enter ${key}`}
              value={formData[key as keyof typeof formData]}
              onChange={handleChange}
              className="border border-gray-300 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          );
        })}
        <button
          type="submit"
          className="w-full bg-primary-600 text-white py-2 px-4 rounded hover:bg-primary-700 transition duration-200"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}
