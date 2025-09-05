"use client";

import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { 
  ShoppingCart, 
  MapPin, 
  User, 
  Mail, 
  Phone,
  Truck,
  Shield,
  Clock,
  Trash2,
  Plus,
  Minus,
  LogIn
} from "lucide-react";

interface FormData {
  fullName: string;
  mobile: string;
  email: string;
  address: string;
  pincode: string;
  landmark: string; // Optional field
  paymentMethod: 'cod' | 'online' | 'upi';
  notes: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { cart, clearCart, updateQuantity, removeFromCart, total } = useCart();

  const [formData, setFormData] = useState<FormData>({
    fullName: session?.user?.fullName || session?.user?.name || "",
    mobile: session?.user?.mobile || "",
    email: session?.user?.email || "",
    address: session?.user?.address || "",
    pincode: session?.user?.pincode || "",
    landmark: "",
    paymentMethod: 'cod',
    notes: ""
  });

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deliveryFee] = useState(0); // Free delivery
  const [discount] = useState(0);

  // Check authentication status
  useEffect(() => {
    
    if (status === "loading") return; // Still loading
    
    if (status === "unauthenticated") {
      toast.error("Please login to continue with checkout");
      
      router.push("/Auth");
      return;
    }
  }, [status, router]);

  // Validation rules
  const validateField = (name: string, value: string): string => {
    switch (name) {
      case 'fullName':
        return !/^[A-Za-z]{2,}\s[A-Za-z]{2,}(?:\s[A-Za-z]{2,})*$/.test(value)
          ? "Please enter your full name (first and last name required)"
          : "";
      case 'mobile':
        return !/^\d{10}$/.test(value)
          ? "Enter a valid 10-digit mobile number"
          : "";
      case 'email':
        return !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
          ? "Enter a valid email address"
          : "";
      case 'address':
        return !value.trim() || value.trim().length < 10
          ? "Enter a complete address (minimum 10 characters)"
          : "";
      case 'pincode':
        if (!/^\d{6}$/.test(value)) {
          return "Enter a valid 6-digit pincode";
        }
        if (!/^800\d{3}$/.test(value)) {
          return "Sorry, we currently deliver only in Patna (800xxx)";
        }
        return "";
      default:
        return "";
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    const requiredFields = ['fullName', 'mobile', 'email', 'address', 'pincode'];
    
    requiredFields.forEach(field => {
      const error = validateField(field, formData[field as keyof FormData] as string);
      if (error) newErrors[field] = error;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (cart.length === 0 && status === "authenticated") {
      router.push('/Products');
    }
  }, [cart, router, status]);

  // Update form data when session is loaded
  useEffect(() => {
    if (session?.user) {
      setFormData(prev => ({
        ...prev,
        fullName: session.user.fullName || session.user.name || prev.fullName,
        mobile: session.user.mobile || prev.mobile,
        email: session.user.email || prev.email,
        address: session.user.address || prev.address,
        pincode: session.user.pincode || prev.pincode,
      }));
    }
  }, [session]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  const shouldShowError = (field: string): boolean => {
    return !!(errors[field] && touched[field]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error("Please fix the errors before submitting");
      return;
    }

    setIsSubmitting(true);

    try {
      const orderData = {
        customerInfo: {
          name: formData.fullName,
          email: formData.email,
          mobile: formData.mobile
        },
        items: cart.map(item => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          unit: item.unit || 'piece'
        })),
        shippingAddress: {
          fullName: formData.fullName,
          mobile: formData.mobile,
          email: formData.email,
          address: formData.address,
          pincode: formData.pincode,
          landmark: formData.landmark
        },
        orderSummary: {
          subtotal: total,
          deliveryFee,
          discount,
          total: total + deliveryFee - discount
        },
        paymentMethod: formData.paymentMethod,
        notes: formData.notes
      };

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (response.ok) {
        clearCart();
        toast.success("Order placed successfully!");
        router.push(`/order-confirmation/${result.orderNumber}`);
      } else {
        toast.error(result.message || "Failed to place order");
      }
    } catch (error) {
      console.error('Order submission error:', error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const finalTotal = total + deliveryFee - discount;

  // Show loading state while checking authentication
  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login required message if not authenticated
  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <LogIn className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">Login Required</h2>
          <p className="text-gray-500 mb-4">Please login to continue with checkout</p>
          <Button 
            color="primary" 
            onClick={() => router.push('/login')}
          >
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-600 mb-2">Your cart is empty</h2>
          <p className="text-gray-500 mb-4">Add some products to continue with checkout</p>
          <Button 
            color="primary" 
            onClick={() => router.push('/products')}
          >
            Browse Products
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
          <p className="text-gray-600 mt-2">Review your order and complete your purchase</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary - Left Side */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <ShoppingCart className="w-5 h-5 mr-2" />
                Order Summary
              </h2>
              
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item._id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded-md"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-500">₹{item.price} each</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item._id, Math.max(0, item.quantity - 1))}
                        className="p-1 rounded-full hover:bg-gray-200"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="text-sm font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item._id, item.quantity + 1)}
                        className="p-1 rounded-full hover:bg-gray-200"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="p-1 rounded-full hover:bg-red-100 text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-sm font-semibold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Delivery Fee</span>
                  <span className="text-green-600">
                    {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee.toFixed(2)}`}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Discount</span>
                    <span>-₹{discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-semibold pt-2 border-t">
                  <span>Total</span>
                  <span>₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-green-50 rounded-lg">
                <div className="flex items-center text-green-800">
                  <Truck className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Free Delivery</span>
                </div>
                <div className="flex items-center text-green-700 mt-1">
                  <Clock className="w-4 h-4 mr-2" />
                  <span className="text-xs">Expected delivery in 2-3 days</span>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center text-blue-800">
                  <Shield className="w-5 h-5 mr-2" />
                  <span className="text-sm font-medium">Cash on Delivery</span>
                </div>
                <div className="text-blue-700 mt-1">
                  <span className="text-xs">Pay when you receive your order</span>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form - Right Side */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Personal Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Input
                      label="Full Name"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      isInvalid={shouldShowError('fullName')}
                      errorMessage={shouldShowError('fullName') ? errors.fullName : ''}
                      startContent={<User className="w-4 h-4 text-gray-400" />}
                      required
                    />
                  </div>
                  
                  <div>
                    <Input
                      label="Mobile Number"
                      name="mobile"
                      type="tel"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      isInvalid={shouldShowError('mobile')}
                      errorMessage={shouldShowError('mobile') ? errors.mobile : ''}
                      startContent={<Phone className="w-4 h-4 text-gray-400" />}
                      required
                    />
                  </div>
                  
                  <div className="md:col-span-2">
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      isInvalid={shouldShowError('email')}
                      errorMessage={shouldShowError('email') ? errors.email : ''}
                      startContent={<Mail className="w-4 h-4 text-gray-400" />}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Delivery Address
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <Textarea
                      label="Complete Address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      onBlur={handleBlur}
                      isInvalid={shouldShowError('address')}
                      errorMessage={shouldShowError('address') ? errors.address : ''}
                      placeholder="House/Flat number, Building name, Street, Area, Colony"
                      required
                      rows={3}
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Input
                        label="Pincode"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        onBlur={handleBlur}
                        isInvalid={shouldShowError('pincode')}
                        errorMessage={shouldShowError('pincode') ? errors.pincode : ''}
                        placeholder="800xxx"
                        required
                      />
                    </div>
                    
                    <div>
                      <Input
                        label="Landmark (Optional)"
                        name="landmark"
                        value={formData.landmark}
                        onChange={handleInputChange}
                        placeholder="Near temple, school, etc."
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Order Notes */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Special Instructions (Optional)
                </h2>
                <Textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Any special delivery instructions or notes for the seller..."
                  rows={3}
                />
              </div>

              {/* Submit Button */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <Button
                  type="submit"
                  color="primary"
                  size="lg"
                  className="w-full"
                  isLoading={isSubmitting}
                  disabled={cart.length === 0}
                >
                  {isSubmitting ? 'Placing Order...' : `Place Order - ₹${finalTotal.toFixed(2)}`}
                </Button>
                
                <p className="text-xs text-gray-500 text-center mt-3">
                  By placing this order, you agree to our Terms of Service and Privacy Policy
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}