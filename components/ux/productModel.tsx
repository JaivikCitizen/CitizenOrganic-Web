"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Button, ButtonGroup } from "@heroui/button";
import { Divider } from "@heroui/divider";
import { useCart } from "@/context/CartContext";

interface product {
  id: number;
  name: string;
  image: string;
  price: string;
  FName: string;
  FDescription: string;
  FoodJourny: string;
  content: React.FunctionComponent;
}

interface ProductModalProps {
  products: product[];
}

export const ProductModal: React.FC<ProductModalProps> = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState<product | null>(null);
  const { cart, addToCart, updateQuantity } = useCart();

  const getQuantity = (productId: number) => {
    const item = cart.find((item) => item.id === productId);
    return item ? item.quantity : 0;
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
        {products.map((product) => (
          <div
            className="max-w-sm bg-white dark:bg-slate-900 shadow-neutral-700 dark:shadow-neutral-500 hover:shadow-2xl shadow-sm rounded-2xl overflow-hidden transition-shadow duration-400"
            key={product.id}
          >
            <Image
              height={600}
              width={600}
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-contain rounded-xl pt-5"
              onError={(e) => {
                e.currentTarget.src = "/placeholder-image.jpg"; // Add a placeholder image
              }}
              priority={true} // For important images above the fold
            />
            <div className="p-4 flex-row h-1/4">
              <h3 className="text-lg font-semibold dark:text-white text-gray-800">
                {product.name}
              </h3>
              <p className="text-green-600 text-xl font-bold mt-2">
                {product.price}
              </p>

              {getQuantity(product.id) === 0 ? (
                <Button
                  color="primary"
                  onClick={() =>
                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: parseFloat(
                        product.price.replace("₹", "").replace(" / kg", "")
                      ),
                      quantity: 1,
                    })
                  }
                >
                  Add to Cart
                </Button>
              ) : (
                <div className="flex items-center space-x-2 mt-2">
                  <ButtonGroup isDisabled={false} className="text-bold">
                  <Button
                    onClick={() =>
                      updateQuantity(
                        product.id,
                        Math.max(0, getQuantity(product.id) - 1)
                      )
                    }
                    >
                    -
                  </Button>
                 
                    <Button>{getQuantity(product.id)}</Button>
                  <Button
                    onClick={() =>
                      updateQuantity(product.id, getQuantity(product.id) + 1)
                    }
                    >
                    +
                  </Button>
                  </ButtonGroup>
                </div>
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
            key="modal"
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
                className="absolute top-4 right-4 text-lg font-bold text-gray-500 hover:text-red-500 hover:scale-100 transition-transform duration-200"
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
                        alt="content"
                        className="object-contain object-center h-full w-full"
                        width={500}
                        height={300}
                        src={selectedProduct.image}
                        onError={(e) => {
                          e.currentTarget.src = "/placeholder-image.jpg";
                        }}
                      />
                    </div>
                    <Divider />
                    <div className="flex flex-col sm:flex-row mt-3">
                      <div className="sm:w-1/3 text-center dark:text-white sm:pr-8 sm:py-4">
                        <div className="w-20 h-20 rounded-full inline-flex items-center justify-center bg-gray-200 text-gray-400">
                          <svg
                            fill="none"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            className="w-10 h-10"
                            viewBox="0 0 24 24"
                          >
                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                            <circle cx="12" cy="7" r="4" />
                          </svg>
                        </div>
                        <div className="flex flex-col items-center text-center justify-center">
                          <h2 className="font-large title-font mt-4 text-gray-900 dark:text-white text-2xl">
                            {selectedProduct.FName}
                          </h2>
                          <div className="w-12 h-1 bg-indigo-500 rounded mt-1 mb-4" />
                          <p className="text-base">
                            {selectedProduct.FDescription}
                          </p>
                        </div>
                      </div>
                      <div className="sm:w-2/3 sm:pl-8 sm:py-8 sm:border-l border-gray-200 sm:border-t-0 border-t mt-4 pt-4 sm:mt-0 text-center sm:text-left dark:text-white">
                        <p className="leading-relaxed text-lg mb-4">
                          {selectedProduct.FoodJourny}
                        </p>

                        {getQuantity(selectedProduct.id) === 0 ? (
                          <Button
                            color="primary"
                            onClick={() => {
                              addToCart({
                                id: selectedProduct.id,
                                name: selectedProduct.name,
                                price: parseFloat(
                                  selectedProduct.price
                                    .replace("₹", "")
                                    .replace(" / kg", "")
                                ),
                                quantity: 1,
                              });
                              setSelectedProduct(null);
                            }}
                          >
                            Add to Cart
                          </Button>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <Button
                              onClick={() =>
                                updateQuantity(
                                  selectedProduct.id,
                                  Math.max(
                                    0,
                                    getQuantity(selectedProduct.id) - 1
                                  )
                                )
                              }
                            >
                              -
                            </Button>
                            <span className="font-medium dark:text-white">
                              {getQuantity(selectedProduct.id)}
                            </span>
                            <Button
                              onClick={() =>
                                updateQuantity(
                                  selectedProduct.id,
                                  getQuantity(selectedProduct.id) + 1
                                )
                              }
                            >
                              +
                            </Button>
                          </div>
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
    </>
  );
};
