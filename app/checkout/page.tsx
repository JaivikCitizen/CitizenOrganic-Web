"use client";

import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { sendEmail } from "@/lib/sendEmail";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    pincode: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(true); // Initially disabled

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Validate form data and cart to enable/disable the button
  useEffect(() => {
    const { name, mobile, email, address, pincode } = formData;
    const isFormValid =
      name.trim() &&
      mobile.trim() &&
      email.trim() &&
      address.trim() &&
      pincode.trim();
    setButtonDisabled(!isFormValid || cart.length === 0);
  }, [formData, cart]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { name, mobile, email, address, pincode } = formData;

    setIsSubmitting(true);

    const success = await sendEmail({
      name,
      email,
      mobile,
      address: `${address}, ${pincode}`,
      pincode,
      cart: cart.map((item) => ({
        _id: item._id, // Use _id instead of id
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
    });

    if (success) {
      clearCart();
      router.push("/thank-you");
    } else {
      alert("Failed to send order. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative">
      {isSubmitting && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="text-white text-lg font-semibold">Submitting Order...</div>
        </div>
      )}

      <div className="max-w-2xl mx-auto p-6 mt-10 bg-white dark:bg-slate-900 shadow-lg rounded-xl relative z-10">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800 dark:text-white">
          Checkout
        </h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            label="Mobile Number"
            name="mobile"
            type="tel"
            value={formData.mobile}
            onChange={handleChange}
            required
          />
          <Input
            label="Email Address"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <Textarea
            label="Delivery Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <Input
            label="Pincode"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
            required
          />
          <Button
            type="submit"
            color="primary"
            disabled={buttonDisabled} // Dynamically disable the button
            size="lg"
            className={`w-full ${
              buttonDisabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            }`}
            isLoading={isSubmitting}
          >
            Submit Order
          </Button>
        </form>
      </div>
    </div>
  );
}
