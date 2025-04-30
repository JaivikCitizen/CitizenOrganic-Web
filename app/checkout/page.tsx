"use client";

import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { sendEmail } from "@/lib/sendEmail"; // Importing the email function

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, clearCart } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    pincode: "", // Ensure pincode is part of the form state
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const { name, mobile, email, address, pincode } = formData;

    // Validate if all fields are filled
    if (!name || !mobile || !email || !address || !pincode) {
      alert("Please fill all fields.");
      return;
    }

    // Send email with order details including pincode
    const success = await sendEmail({
      name,
      email,
      mobile,
      address: `${address}, ${pincode}`, // Include pincode in address
      pincode, // Include pincode here for SendEmailProps
      cart: cart.map((item) => ({
        id: item.id,        // Include the id
        name: item.name,
        price: item.price,  // Include the price
        quantity: item.quantity, // Ensure quantity is included
      })),
    });

    if (success) {
      alert("Order placed successfully!");
      alert("A confirmation email has been sent to you.");
      clearCart();  // Clear the cart after placing the order
      router.push("/thank-you");  // Navigate to the Thank You page
    } else {
      alert("Failed to send order. Please try again.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 mt-10 bg-white dark:bg-slate-900 shadow-lg rounded-xl">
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
        <Button type="submit" color="primary" size="lg" className="w-full">
          Submit Order
        </Button>
      </form>
    </div>
  );
}
