"use client";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-neutral-900">
      <Image src={'/logo.png'} alt="Jaivik" width={500} height={500} className="rounded-full mb-2" />
      <h1 className="text-6xl font-bold text-green-600 mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2 text-gray-800 dark:text-white">Page Not Found</h2>
      <p className="mb-2 text-gray-600 dark:text-gray-300">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
        <div className="text-xl sm:text-md items-center text-center mx-auto my-2 text-bold">
        We got you Covered
        </div>
      <Link
        href="/"
        className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
      >
        Go Home
      </Link>
    </div>
  );
}