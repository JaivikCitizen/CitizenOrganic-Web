"use client";

import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";
import axios from 'axios';
import Link from 'next/link';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import React, { useEffect, useReducer } from 'react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
  },
};

interface State {
  loading: boolean;
  summary: {
    salesData: { _id: string; totalSales: number }[];
    ordersPrice?: number;
    ordersCount?: number;
    productsCount?: number;
    usersCount?: number;
  };
  error: string;
}

interface Action {
  type: 'FETCH_REQUEST' | 'FETCH_SUCCESS' | 'FETCH_FAIL';
  payload?: any;
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'FETCH_REQUEST':
      return { ...state, loading: true, error: '' };
    case 'FETCH_SUCCESS':
      return { ...state, loading: false, summary: action.payload, error: '' };
    case 'FETCH_FAIL':
      return { ...state, loading: false, error: action.payload };
    default:
      return state; // Return the current state in the default case
  }
}

const DashboardPage = () => {
  const [{ loading, error, summary }, dispatch] = useReducer(reducer, {
    loading: true,
    summary: { salesData: [] },
    error: '',
  });

  const router = useRouter();

  const logouthandler = () => {
    localStorage.removeItem("isAdminLoggedIn"); // Remove the login status from local storage
    router.push("/Admin"); // Redirect to the admin login page
  };

  const handleProductManagement = () => {
    router.push("/Admin/Dashbord/Products"); // Navigate to product management page
  };

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isAdminLoggedIn");
    if (!isLoggedIn) {
      router.push("/Admin");
    }
  }, [router]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch({ type: 'FETCH_REQUEST' });
        const { data } = await axios.get(`/api/admin/summary`);
        dispatch({ type: 'FETCH_SUCCESS', payload: data });
      } catch (err:any) {
        dispatch({ type: 'FETCH_FAIL', payload: console.error(err.message),
         });
      }
    };

    fetchData();
  }, []);

  const data = {
    labels: summary.salesData.map((x) => x._id), // 2022/01 2022/03
    datasets: [
      {
        label: 'Sales',
        backgroundColor: 'rgba(162, 222, 208, 1)',
        data: summary.salesData.map((x) => x.totalSales),
      },
    ],
  };

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className='w-screen '>
        <Button className='right-0' color='danger' size='lg' onClick={logouthandler}>
          Logout
        </Button>
      </div>
      <div className="w-full p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
        <div className="space-y-4">
          <Button
            color="primary"
            size="lg"
            className="w-full"
            onClick={handleProductManagement}
          >
            Manage Products
          </Button>
        </div>
      </div>
      <div title="Admin Dashboard">
        <div className="grid md:grid-cols-4 md:gap-5">
          <div>
            <ul className='border-r-4 border-r-gray-500'>
              <li>
                <Link href="/admin/dashboard">
                  <span className="font-bold">Dashboard</span>
                </Link>
              </li>
              <li>
                <Link href="/admin/products">Products</Link>
              </li>
              
            </ul>
          </div>
          <div className="md:col-span-3">
            <h1 className="mb-4 text-xl">Admin Dashboard</h1>
            {loading ? (
              <div>Loading...</div>
            ) : error ? (
              <div className="alert-error">{error}</div>
            ) : (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-4">
                  <Link href="/admin/orders">
                    <div className="card m-5 p-5">
                      <p className="text-3xl">₹{summary.ordersPrice} </p>
                      <p>Sales</p>
                      View sales
                    </div>
                  </Link>
                  <Link href="/admin/products">
                    <div className="card m-5 p-5">
                      <p className="text-3xl">{summary.productsCount} </p>
                      <p>Products</p>
                      View products
                    </div>
                  </Link>
                </div>
                <h2 className="text-xl">Sales Report</h2>
                <Bar
                  options={{
                    plugins: {
                      legend: {
                        display: true,
                        position: 'right', // Move legend configuration here
                      },
                    },
                  }}
                  data={data}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
