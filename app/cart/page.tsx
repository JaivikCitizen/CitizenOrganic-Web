"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, ButtonGroup } from "@heroui/button";

export default function CartPage() {
  const { cart, total, removeFromCart, updateQuantity } = useCart();
  const router = useRouter();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center">
          <p className="text-xl mb-4">Your cart is empty</p>
          <Link href="/Products">
            <Button color="primary">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {cart.map((item) => (
            <div 
              key={`cart-item-${item.id}`} 
              className="flex justify-between items-center p-4 bg-white rounded-lg shadow"
            >
              <div className="flex items-center gap-4">
                <Image
                  src={item.image || '/placeholder.png'}
                  alt={item.name}
                  width={80}
                  height={80}
                  className="rounded-md"
                />
                <div>
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-green-600">₹{item.price}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <ButtonGroup>
                  <Button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    -
                  </Button>
                  <Button>{item.quantity}</Button>
                  <Button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </Button>
                </ButtonGroup>
                <Button 
                  color="danger"
                  variant="ghost"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </Button>
              </div>
            </div>
          ))}
          
          <div className="mt-6 p-4 bg-white rounded-lg shadow">
            <div className="flex justify-between mb-4">
              <span className="font-semibold">Total:</span>
              <span className="font-bold">₹{total}</span>
            </div>
            <Button
              color="primary"
              className="w-full"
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