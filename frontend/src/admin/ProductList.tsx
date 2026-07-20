import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router";
import type { Get_Product_type } from "./type";

export default function ProductList() {
  const [products, setProducts] = useState<Get_Product_type[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        console.log(response.data, "products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  const deleteProduct = async (id: string) => {
    try {
      await api.delete(`/products/delete/${id}`);
      setProducts(
        products.filter((product: Get_Product_type) => product._id !== id),
      );
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold mb-4">Product List</h2>
      <Link
        to="/admin/products/add"
        className="inline-block mb-4 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition duration-200"
      >
        Add New Product
      </Link>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 p-2">Title</th>
            <th className="border border-gray-300 p-2">Description</th>
            <th className="border border-gray-300 p-2">Price</th>
            <th className="border border-gray-300 p-2">Stock</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product: Get_Product_type) => (
            <tr key={product._id} className="hover:bg-gray-100">
              <td className="border border-gray-300 p-2">{product.name}</td>
              <td className="border border-gray-300 p-2">
                {product.description}
              </td>
              <td className="border border-gray-300 p-2">
                ${product.price.toFixed(2)}
              </td>
              <td className="border border-gray-300 p-2">{product.inStock}</td>
              <td className="border border-gray-300 p-2">
                <Link
                  to={`/admin/products/edit/${product._id}`}
                  className="text-primary-600 hover:underline"
                >
                  Edit
                </Link>
                <button
                  className="ml-4 text-red-500 hover:underline"
                  onClick={() => deleteProduct(product._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
