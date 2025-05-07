"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, ButtonGroup } from "@heroui/button";
import { useEffect, useState } from "react";
import type { CartItem } from "@/types/index";

export default function CartPage() {
  const { cart, total, removeFromCart, updateQuantity } = useCart();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <div className="p-4 md:p-6 flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6">Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-lg md:text-xl mb-4">Your cart is empty</p>
          <Link href="/Products">
            <Button color="primary" className="w-full md:w-auto">
              Continue Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.map((item: CartItem) => (
            <div 
              key={`cart-item-${item._id}`}
              className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-white rounded-lg shadow gap-4"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
                <div className="relative w-full sm:w-20 h-20 sm:h-20">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="rounded-md object-cover"
                  />
                </div>
                <div className="w-full sm:w-auto">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-green-600 text-base">₹{item.price}/{item.unit}</p>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <ButtonGroup className="scale-90 sm:scale-100">
                  <Button
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    className="px-3 py-1"
                  >
                    -
                  </Button>
                  <Button className="px-4 py-1">{item.quantity}</Button>
                  <Button
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                    className="px-3 py-1"
                  >
                    +
                  </Button>
                </ButtonGroup>
                <Button 
                  color="danger"
                  variant="ghost"
                  onClick={() => removeFromCart(item._id)}
                  className="w-full sm:w-auto text-sm"
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
          
          <div className="mt-6 p-4 bg-white rounded-lg shadow sticky bottom-0 sm:relative">
            <div className="flex justify-between mb-4">
              <span className="font-semibold text-lg">Total:</span>
              <span className="font-bold text-lg">₹{total.toFixed(2)}</span>
            </div>
            <Button
              color="primary"
              className="w-full py-3 text-lg"
              onClick={() => router.push('/checkout')}
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}