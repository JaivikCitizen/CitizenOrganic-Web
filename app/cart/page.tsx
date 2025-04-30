"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { cart, total, removeFromCart, updateQuantity, clearCart } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    alert("Proceeding to checkout...");
    clearCart();
    router.push("/thank-you"); // Redirect to a thank-you page after checkout
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-center text-lg">Your cart is empty.</p>
      ) : (
        <div className="max-w-4xl mx-auto">
          <div className="space-y-6">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white dark:bg-gray-800 shadow-md rounded-lg p-4"
              >
                <div className="flex items-center space-x-4">
                  <Image
                    src={`/${item.name}.jpg`} // Replace with actual image path
                    alt={item.name}
                    width={80}
                    height={80}
                    className="rounded-lg"
                  />
                  <div>
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="text-blue-500">₹{item.price} /KG</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <input
                    type="number"
                    value={item.quantity}
                    onChange={(e) =>
                      updateQuantity(item.id, parseInt(e.target.value) || 1)
                    }
                    className="w-16 border rounded-lg text-center"
                  />
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-lg shadow-md">
            <h2 className="text-xl font-bold">Cart Summary</h2>
            <p className="text-lg mt-2">Total: ₹{total}</p>
            <button
              onClick={handleCheckout}
              className="mt-4 w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}