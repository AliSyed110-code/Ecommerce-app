import { useParams } from "react-router";

const OrderSuccess = () => {
  const { orderId } = useParams();

  const goHome = () => {
    window.location.href = "/";
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Order Placed Successfully!</h1>
      <p>Thank you for your order! Your order ID is: {orderId}</p>
      <button
        className="mt-4 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition duration-200"
        onClick={goHome}
      >
        Go Home
      </button>
    </div>
  );
};

export default OrderSuccess;
