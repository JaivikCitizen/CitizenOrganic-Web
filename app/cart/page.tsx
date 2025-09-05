"use client";

import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button, ButtonGroup } from "@heroui/button";
import { useEffect, useState } from "react";
import { LogIn, ShoppingCart, User, AlertCircle } from "lucide-react";
import type { CartItem } from "@/types/index";

export default function CartPage() {
  const { cart, total, removeFromCart, updateQuantity } = useCart();
  const { data: session, status } = useSession();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Handle checkout click - redirect to auth if not logged in
  const handleCheckoutClick = () => {
    if (status === 'unauthenticated') {
      // Redirect to auth with cart callback URL
      router.push('/Auth?callbackUrl=' + encodeURIComponent('/cart'));
    } else {
      // User is authenticated, proceed to checkout
      router.push('/checkout');
    }
  };

  // Show loading state during initial client render or auth loading
  if (!isClient || status === 'loading') {
    return (
      <div className="p-4 md:p-6 flex justify-center items-center min-h-screen">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-10 w-10 md:h-12 md:w-12 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        <ShoppingCart className="w-6 h-6 md:w-8 md:h-8 text-green-600" />
        <h1 className="text-2xl md:text-3xl font-bold">Shopping Cart</h1>
      </div>
      
      {/* Authentication Status Banner */}
      {status === 'unauthenticated' && cart.length > 0 && (
        <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-medium text-orange-900 mb-1">Login Required for Checkout</h3>
              <p className="text-orange-700 text-sm mb-3">
                You can browse your cart, but you will need to login to proceed with checkout.
              </p>
              <Button
                size="sm"
                color="warning"
                onClick={() => router.push('/Auth?callbackUrl=' + encodeURIComponent('/cart'))}
                className="text-sm"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Login Now
              </Button>
            </div>
          </div>
        </div>
      )}
      
      {cart.length === 0 ? (
        <div className="text-center py-12">
          <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-lg md:text-xl mb-2 text-gray-600">Your cart is empty</p>
          <p className="text-gray-500 mb-6">Add some products to get started</p>
          <Link href="/Products">
            <Button color="primary" className="w-full md:w-auto px-8 py-3">
              Continue Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Cart Items */}
          <div className="space-y-4">
            {cart.map((item: CartItem) => (
              <div 
                key={`cart-item-${item._id}`}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 md:p-6 bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow gap-4"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full sm:w-auto">
                  <div className="relative w-full sm:w-20 md:w-24 h-20 md:h-24">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="rounded-md object-cover"
                    />
                  </div>
                  <div className="w-full sm:w-auto">
                    <h3 className="font-semibold text-lg md:text-xl text-gray-900">{item.name}</h3>
                    <p className="text-green-600 text-base md:text-lg font-medium">₹{item.price}/{item.unit}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Subtotal: ₹{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 hidden sm:inline">Qty:</span>
                    <ButtonGroup className="scale-90 sm:scale-100">
                      <Button
                        onClick={() => updateQuantity(item._id, item.quantity - 1)}
                        className="px-3 py-1"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </Button>
                      <Button className="px-4 py-1 font-medium">{item.quantity}</Button>
                      <Button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="px-3 py-1"
                      >
                        +
                      </Button>
                    </ButtonGroup>
                  </div>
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
          </div>
          
          {/* Cart Summary */}
          <div className="mt-8 p-4 md:p-6 bg-white rounded-lg shadow-sm border sticky bottom-0 sm:relative">
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-base">
                <span className="text-gray-600">Items ({cart.length}):</span>
                <span className="font-medium">₹{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base">
                <span className="text-gray-600">Delivery:</span>
                <span className="font-medium text-green-600">FREE</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-semibold text-lg md:text-xl">Total:</span>
                <span className="font-bold text-lg md:text-xl text-green-600">₹{total.toFixed(2)}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <Button
                color="primary"
                className="w-full py-3 text-lg font-medium"
                onClick={handleCheckoutClick}
              >
                {status === 'unauthenticated' ? (
                  <div className="flex items-center justify-center gap-2">
                    <LogIn className="w-5 h-5" />
                    Login to Checkout
                  </div>
                ) : (
                  'Proceed to Checkout'
                )}
              </Button>
              <Link href="/Products" className="block">
                <Button
                  variant="ghost"
                  className="w-full py-2 text-base"
                >
                  Continue Shopping
                </Button>
              </Link>
            </div>
            
            {/* User Status Message */}
            <div className="mt-4 p-3 rounded-lg">
              {status === 'authenticated' && session ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <div className="flex items-center text-green-800 text-sm">
                    <User className="w-4 h-4 mr-2" />
                    <span>Welcome back, {session.user.name?.split(' ')[0]}! Ready to checkout?</span>
                  </div>
                </div>
              ) : (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <div className="flex items-start gap-2">
                    <LogIn className="w-4 h-4 text-blue-600 mt-0.5" />
                    <div className="text-blue-800 text-sm">
                      <p className="font-medium mb-1">Guest Shopping</p>
                      <p>Your items are saved locally. Login to secure your cart and checkout.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}