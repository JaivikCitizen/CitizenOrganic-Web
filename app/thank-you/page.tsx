"use client";

import { Button } from "@heroui/button";
import Link from "next/link";

export default function ThankYouPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white dark:bg-slate-900 p-6">
      <div className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 p-10 rounded-2xl shadow-xl max-w-xl w-full text-center">
        <h1 className="text-4xl font-bold mb-4">Thank You!</h1>
        <p className="text-lg mb-6">
          Your order has been received. One of our executives will contact you shortly to confirm the details.
        </p>
        <Link href="/">
          <Button color="primary">Back to Home</Button>
        </Link>
      </div>
    </div>
  );
}
