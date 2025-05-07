"use client";

import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";
import Link from 'next/link';
import React, { useEffect } from 'react';

const DashboardPage = () => {
  const router = useRouter();

  const logouthandler = () => {
    localStorage.removeItem("isAdminLoggedIn");
    router.push("/Admin");
  };

  const handleProductManagement = () => {
    router.push("/Admin/Dashbord/Products");
  };

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      router.push("/Admin");
    }
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900 p-4">
      <div className="w-full flex justify-end mb-4">
        <Button color="danger" size="lg" onClick={logouthandler}>
          Logout
        </Button>
      </div>

      <div className="w-full max-w-4xl bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6">
        <h1 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
          Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div 
            className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer"
            onClick={handleProductManagement}
          >
            <h2 className="text-xl font-semibold mb-2">Product Management</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Add, edit, or remove products from your inventory
            </p>
            <Link href={"/Admin/Dashbord/Products"}>
            <Button
              color="primary"
              size="lg"
              className="w-full mt-4"
              >
              Manage Products
            </Button>
              </Link>
          </div>

          <div className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold mb-2">Quick Navigation</h2>
            <nav className="space-y-2">
              <Link 
                href="/Admin/Dashbord/Products"
                className="block p-2 hover:bg-gray-100 dark:hover:bg-gray-600 rounded transition-colors"
              >
                Products List
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
