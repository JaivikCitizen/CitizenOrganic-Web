"use client";
import { useCart } from "@/context/CartContext";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button, ButtonGroup } from "@heroui/button";
import { Divider } from "@heroui/divider";
import Link from "next/link";

type Product = {
  _id: string;
  name: string;
  image: string;
  price: string | number;
  farmerName: string;
  category: string;
  subCategory?: string;
  farmerDetails: string;
  productDetails: string;
  unit: string;
};

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const { cart, addToCart, updateQuantity } = useCart();

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  const getQuantity = (productId: string) => {
    const item = cart.find((item) => Number(item.id) === Number(productId));
    return item ? item.quantity : 0;
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch("/api/products");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Data received is not an array");
        }
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch products");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (isLoading) {
    return (
      <div className="p-6 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <div className="relative">
          <Link href="/cart">
            <Button color="primary" className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Cart ({cartItemCount})
            </Button>
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="max-w-sm bg-white dark:bg-slate-900 shadow-neutral-700 dark:shadow-neutral-500 hover:shadow-2xl shadow-sm rounded-2xl overflow-hidden transition-shadow duration-400"
          >
            <Image
              height={600}
              width={600}
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-contain rounded-xl pt-5"
            />
            <div className="p-4 flex-row h-1/4">
              <h3 className="text-lg font-semibold dark:text-white text-gray-800">
                {product.name}
              </h3>
              <p className="text-green-600 text-xl font-bold mt-2">
                ₹{product.price}/{product.unit}
              </p>

              {getQuantity(product._id) === 0 ? (
                <Button
                  color="primary"
                  onClick={() =>
                    addToCart({
                      id: Number(product._id),
                      name: product.name,
                      price: Number(product.price),
                      quantity: 1,
                    })
                  }
                >
                  Add to Cart
                </Button>
              ) : (
                <ButtonGroup>
                  <Button
                    onClick={() =>
                      updateQuantity(
                        Number(product._id),
                        Math.max(0, getQuantity(product._id) - 1)
                      )
                    }
                  >
                    -
                  </Button>
                  <Button>{getQuantity(product._id)}</Button>
                  <Button
                    onClick={() =>
                      updateQuantity(Number(product._id), getQuantity(product._id) + 1)
                    }
                  >
                    +
                  </Button>
                </ButtonGroup>
              )}

              <Button
                color="secondary"
                className="ml-2 mt-2"
                variant="bordered"
                onClick={() => setSelectedProduct(product)}
              >
                View Details
              </Button>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              className="bg-white dark:bg-neutral-900 w-[90%] max-w-4xl max-h-[90vh] overflow-auto rounded-xl p-4 relative"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-lg font-bold text-gray-500 hover:text-red-500"
              >
                ×
              </button>

              <div className="text-gray-600 body-font">
                <h2 className="text-2xl font-bold mb-4 text-neutral-800 dark:text-neutral-100 bg-gradient-to-t from-green-700 to-green-300 text-transparent bg-clip-text">
                  {selectedProduct.name}
                </h2>
                <div className="container px-5 py-8 mx-auto flex flex-col">
                  <div className="lg:w-4/6 mx-auto">
                    <div className="rounded-lg h-64 overflow-hidden">
                      <Image
                        alt={selectedProduct.name}
                        className="object-contain object-center h-full w-full"
                        width={500}
                        height={300}
                        src={selectedProduct.image}
                      />
                    </div>
                    <Divider />
                    <div className="flex flex-col sm:flex-row mt-3">
                      <div className="sm:w-1/3 text-center dark:text-white sm:pr-8 sm:py-4">
                        <div className="flex flex-col items-center text-center justify-center">
                          <h2 className="font-large title-font mt-4 text-gray-900 dark:text-white text-2xl">
                            {selectedProduct.farmerName}
                          </h2>
                          <div className="w-12 h-1 bg-green-500 rounded mt-1 mb-4" />
                          <p className="text-base">{selectedProduct.farmerDetails}</p>
                        </div>
                      </div>
                      <div className="sm:w-2/3 sm:pl-8 sm:py-8 sm:border-l border-gray-200 sm:border-t-0 border-t mt-4 pt-4 sm:mt-0 text-center sm:text-left dark:text-white">
                        <p className="leading-relaxed text-lg mb-4">
                          {selectedProduct.productDetails}
                        </p>
                        <p className="text-green-600 text-xl font-bold mb-4">
                          ₹{selectedProduct.price}/{selectedProduct.unit}
                        </p>

                        {getQuantity(selectedProduct._id) === 0 ? (
                          <Button
                            color="primary"
                            onClick={() => {
                              addToCart({
                                id: Number(selectedProduct._id),
                                name: selectedProduct.name,
                                price: Number(selectedProduct.price),
                                quantity: 1,
                              });
                              setSelectedProduct(null);
                            }}
                          >
                            Add to Cart
                          </Button>
                        ) : (
                          <ButtonGroup>
                            <Button
                              onClick={() =>
                                updateQuantity(
                                  Number(selectedProduct._id),
                                  Math.max(0, getQuantity(selectedProduct._id) - 1)
                                )
                              }
                            >
                              -
                            </Button>
                            <Button>{getQuantity(selectedProduct._id)}</Button>
                            <Button
                              onClick={() =>
                                updateQuantity(
                                  Number(selectedProduct._id),
                                  getQuantity(selectedProduct._id) + 1
                                )
                              }
                            >
                              +
                            </Button>
                          </ButtonGroup>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}