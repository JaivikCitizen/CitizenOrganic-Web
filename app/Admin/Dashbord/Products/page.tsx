"use client";

import { useState, useEffect } from "react";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";
import { useRouter } from "next/navigation";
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
}

export default function ProductManagementPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);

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
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        category: editingProduct.category,
        subCategory: editingProduct.subCategory || "",
        price: editingProduct.price.toString(),
        unit: editingProduct.unit,
        farmerName: editingProduct.farmerName,
        farmerDetails: editingProduct.farmerDetails,
        productDetails: editingProduct.productDetails,
        image: editingProduct.image,
      });
    }
  }, [editingProduct]);

  const fetchProducts = async () => {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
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
        fileType: file.type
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

      // Only upload new image if selected
      if (selectedImage) {
        imageUrl = await handleImageUpload(selectedImage);
        if (!imageUrl) {
          throw new Error("Image upload failed");
        }
      }

      // When editing, only include changed fields
      const changedFields: Partial<typeof formData> = {};
      if (editingProduct) {
        Object.keys(formData).forEach((key) => {
          const k = key as keyof typeof formData;
          if (formData[k] !== editingProduct[k as keyof Product]) {
            changedFields[k] = formData[k];
          }
        });
        // Convert price to number if it was changed
        if (changedFields.price) {
          changedFields.price = String(changedFields.price);
        }
      } else {
        // For new products, validate all required fields
        if (!formData.name || !formData.category || !formData.price || !formData.unit) {
          throw new Error("Please fill all required fields");
        }
      }

      const url = editingProduct
        ? `/api/products/${editingProduct._id}`
        : "/api/products";

      const productData = editingProduct
        ? changedFields // Send only changed fields for edit
        : {
            ...formData,
            price: Number(formData.price),
            image: imageUrl,
          };

      console.log("Sending product data:", productData);

      const response = await fetch(url, {
        method: editingProduct ? "PATCH" : "POST", // Use PATCH for partial updates
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      const responseData = await response.json();

      if (!response.ok) {
        throw new Error(responseData.error || "Failed to save product");
      }

      // Reset form and refresh products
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
      });
      setSelectedImage(null);
      setEditingProduct(null);
      fetchProducts();
    } catch (error) {
      console.error("Error:", error);
      setError(error instanceof Error ? error.message : "An unknown error occurred");
    } finally {
      setIsSubmitting(false);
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
    });
    setSelectedImage(null);
  };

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
            <label className="block text-sm font-medium text-gray-700">
              Product Image {!editingProduct && <span className="text-red-500">*</span>}
            </label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  if (file.size > 5 * 1024 * 1024) { // 5MB limit
                    setError("Image size should be less than 5MB");
                    e.target.value = '';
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
          <div
            key={product._id}
            className="border rounded-lg p-4 bg-white shadow"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={200}
              className="rounded-lg object-cover"
            />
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
        ))}
      </div>
    </div>
  );
}
