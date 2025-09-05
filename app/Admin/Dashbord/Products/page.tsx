"use client";

import { useState, useEffect } from "react";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import Image from "next/image";

interface Product {
  _id: string;
  name: string;
  category: string;
  subCategory?: string;
  price: number;
  unit: string;
  farmerName: string;
  farmerDetails: string;
  productDetails: string;
  image: string;
  inStock: boolean; // Add this field
}

export default function ProductManagementPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [stockStatus, setStockStatus] = useState<Record<string, boolean>>({});

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    subCategory: "",
    price: "",
    unit: "kg",
    farmerName: "",
    farmerDetails: "",
    productDetails: "",
    image: "",
    inStock: true,
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name || "",
        category: editingProduct.category || "",
        subCategory: editingProduct.subCategory || "",
        price: editingProduct.price?.toString() || "",
        unit: editingProduct.unit || "kg",
        farmerName: editingProduct.farmerName || "",
        farmerDetails: editingProduct.farmerDetails || "",
        productDetails: editingProduct.productDetails || "",
        image: editingProduct.image || "",
        inStock: editingProduct.inStock ?? true,
      });
    } else {
      setFormData({
        name: "",
        category: "",
        subCategory: "",
        price: "",
        unit: "kg",
        farmerName: "",
        farmerDetails: "",
        productDetails: "",
        image: "",
        inStock: true,
      });
    }
  }, [editingProduct]);

  // Update stockStatus when products change
  useEffect(() => {
    const initialStockStatus = products.reduce((acc, product) => ({
      ...acc,
      [product._id]: product.inStock
    }), {});
    setStockStatus(initialStockStatus);
  }, [products]);

  const fetchProducts = async () => {
    try {
      console.log('Fetching products...');
      const response = await fetch("/api/products");
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.status}`);
      }
      const data = await response.json();
      console.log('Fetched products:', data);
      
      // Ensure all products have inStock field
      const productsWithStock = data.map((product: Product) => ({
        ...product,
        inStock: product.inStock ?? true // Default to true if undefined
      }));
      
      console.log('Processed products with stock status:', productsWithStock);
      setProducts(productsWithStock);
      
      // Update stock status state
      const initialStockStatus = productsWithStock.reduce((acc: Record<string, boolean>, product: Product) => ({
        ...acc,
        [product._id]: product.inStock
      }), {});
      setStockStatus(initialStockStatus);
    } catch (error) {
      console.error("Error fetching products:", error);
      setError(error instanceof Error ? error.message : "Failed to fetch products");
    }
  };

  const handleImageUpload = async (file: File) => {
    try {
      const formData = new FormData();
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
      const uploadPreset = "Jaivik"; // Must match your Cloudinary upload preset name

      if (!cloudName) {
        throw new Error("Cloudinary configuration is missing");
      }

      formData.append("file", file);
      formData.append("upload_preset", uploadPreset);
      formData.append("cloud_name", cloudName);

      console.log("Starting image upload to Cloudinary...", {
        cloudName,
        uploadPreset,
        fileSize: file.size,
        fileType: file.type,
      });

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Cloudinary upload failed:", errorData);
        throw new Error(
          errorData.error?.message ||
            errorData.message ||
            "Failed to upload image"
        );
      }

      const data = await response.json();
      console.log("Image upload successful:", data.secure_url);
      return data.secure_url;
    } catch (error) {
      console.error("Image upload error:", error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      let imageUrl = formData.image;

      if (selectedImage) {
        imageUrl = await handleImageUpload(selectedImage);
        if (!imageUrl) {
          throw new Error("Image upload failed");
        }
      }

      const productData = editingProduct
        ? {
            ...formData,
            price: Number(formData.price),
            image: imageUrl || formData.image,
            inStock: formData.inStock
          }
        : {
            ...formData,
            price: Number(formData.price),
            image: imageUrl,
            inStock: true
          };

      console.log('Submitting product data:', productData);

      const url = editingProduct
        ? `/api/products/${editingProduct._id}`
        : "/api/products";

      const response = await fetch(url, {
        method: editingProduct ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to save product");
      }

      const savedProduct = await response.json();
      console.log('Product saved successfully:', savedProduct);

      // Update local state
      if (editingProduct) {
        setProducts(prevProducts =>
          prevProducts.map(p =>
            p._id === editingProduct._id ? savedProduct : p
          )
        );
      } else {
        setProducts(prevProducts => [...prevProducts, savedProduct]);
      }

      // Reset form
      setFormData({
        name: "",
        category: "",
        subCategory: "",
        price: "",
        unit: "kg",
        farmerName: "",
        farmerDetails: "",
        productDetails: "",
        image: "",
        inStock: true,
      });
      setSelectedImage(null);
      setEditingProduct(null);

    } catch (error) {
      console.error("Error:", error);
      setError(
        error instanceof Error ? error.message : "An unknown error occurred"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleInStock = async (productId: string) => {
    try {
      const currentProduct = products.find(p => p._id === productId);
      if (!currentProduct) {
        throw new Error("Product not found");
      }

      const newStatus = !currentProduct.inStock;
      console.log('Toggling stock status:', { 
        productId, 
        currentStatus: currentProduct.inStock, 
        newStatus 
      });

      // Update database
      const response = await fetch(`/api/products/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inStock: newStatus }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update stock status");
      }

      const updatedProduct = await response.json();
      console.log('Stock status updated successfully:', updatedProduct);

      // Update local state
      setProducts(prevProducts => 
        prevProducts.map(product => 
          product._id === productId 
            ? { ...product, inStock: newStatus }
            : product
        )
      );

      setStockStatus(prev => ({
        ...prev,
        [productId]: newStatus
      }));

    } catch (error) {
      console.error("Error toggling stock status:", error);
      setError(error instanceof Error ? error.message : "Failed to update stock status");
    }
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
    setFormData({
      name: "",
      category: "",
      subCategory: "",
      price: "",
      unit: "kg",
      farmerName: "",
      farmerDetails: "",
      productDetails: "",
      image: "",
      inStock: true, // Reset inStock to default value
    });
    setSelectedImage(null);
  };

  function ProductCard({ product }: { product: Product }) {
    const isInStock = stockStatus[product._id] ?? product.inStock;

    return (
      <div className="relative">
        {/* Out of Stock Badge */}
        {!isInStock && (
          <div className="absolute top-4 right-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full transform rotate-12">
            Out of Stock
          </div>
        )}

        <div
          className={`max-w-sm bg-white dark:bg-slate-900 shadow-neutral-700 dark:shadow-neutral-500 hover:shadow-2xl shadow-sm rounded-2xl overflow-hidden transition-shadow duration-400 ${
            !isInStock ? "opacity-75" : ""
          }`}
        >
          <Image
            src={product.image}
            alt={product.name}
            width={300}
            height={200}
            className="rounded-lg object-cover"
          />
          <div className="p-4">
            <h3 className="font-bold mt-2">{product.name}</h3>
            <p>
              ₹{product.price}/{product.unit}
            </p>
            <div className="mt-2 space-x-2">
              <Button
                color="secondary"
                size="sm"
                onClick={() => setEditingProduct(product)}
              >
                Edit
              </Button>
              <Button
                color={isInStock ? "danger" : "success"}
                size="sm"
                onClick={() => toggleInStock(product._id)}
              >
                {isInStock ? "Mark Out of Stock" : "Mark In Stock"}
              </Button>
              <Button
                color="danger"
                size="sm"
                onClick={async () => {
                  if (confirm("Are you sure you want to delete this product?")) {
                    await fetch(`/api/products/${product._id}`, {
                      method: "DELETE",
                    });
                    fetchProducts();
                  }
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          {editingProduct ? `Edit Product: ${editingProduct.name}` : "Add New Product"}
        </h1>
        {editingProduct && (
          <Button
            color="secondary"
            onClick={handleCancelEdit}
          >
            Cancel Edit
          </Button>
        )}
      </div>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Product Name"
            name="name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
            required
          />
          <br />
          <Input
            label="Category"
            name="category"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
            required
          />
          <Input
            label="Sub Category"
            name="subCategory"
            value={formData.subCategory}
            onChange={(e) =>
              setFormData({ ...formData, subCategory: e.target.value })
            }
          />
          <div className="flex gap-2">
            <Input
              label="Price"
              name="price"
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
              required
            />
            <Input
              label="Unit"
              name="unit"
              value={formData.unit}
              onChange={(e) =>
                setFormData({ ...formData, unit: e.target.value })
              }
              required
            />
          </div>
          <br />
          <Input
            label="Farmer Name"
            name="farmerName"
            value={formData.farmerName}
            onChange={(e) =>
              setFormData({ ...formData, farmerName: e.target.value })
            }
            required
          />
          <Textarea
            label="Farmer Details"
            name="farmerDetails"
            value={formData.farmerDetails}
            onChange={(e) =>
              setFormData({ ...formData, farmerDetails: e.target.value })
            }
            required
          />
          <Textarea
            label="Product Details"
            name="productDetails"
            value={formData.productDetails}
            onChange={(e) =>
              setFormData({ ...formData, productDetails: e.target.value })
            }
            required
          />
          <div className="space-y-2">
            <br />
            <label className="block text-sm font-medium text-gray-700">
              Product Image {!editingProduct && <span className="text-red-500">*</span>}
            </label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  if (file.size > 5 * 1024 * 1024) {
                    // 5MB limit
                    setError("Image size should be less than 5MB");
                    e.target.value = "";
                    return;
                  }
                  setSelectedImage(file);
                  setError(null);
                }
              }}
              required={!editingProduct}
            />
            {selectedImage && (
              <p className="text-sm text-gray-500">
                Selected: {selectedImage.name}
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={formData.inStock}
              onChange={(e) =>
                setFormData({ ...formData, inStock: e.target.checked })
              }
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 dark:peer-focus:ring-green-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
            <span className="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
              In Stock
            </span>
          </label>
        </div>
        <Button
          type="submit"
          color="primary"
          isLoading={isSubmitting}
          className="w-full"
        >
          {editingProduct ? "Update Product" : "Add Product"}
        </Button>
      </form>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}
