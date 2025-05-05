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
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || "Jaivik");

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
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
        throw new Error(`Upload failed: ${errorData.message}`);
      }
      
      const data = await response.json();
      return data.secure_url;
    } catch (error) {
      console.error("Error uploading image:", error);
      throw error;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (selectedImage) {
        const imageUrl = await handleImageUpload(selectedImage);
        if (!imageUrl) {
          throw new Error("Image upload failed");
        }
        formData.image = imageUrl;
      }

      const url = editingProduct
        ? `/api/products/${editingProduct._id}`
        : "/api/products";

      const response = await fetch(url, {
        method: editingProduct ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || "Failed to save product");
      }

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
      console.error("Error saving product:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        {editingProduct ? "Edit Product" : "Add New Product"}
      </h1>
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
            type="file"
            accept="image/*"
            onChange={(e) =>
              setSelectedImage(e.target.files ? e.target.files[0] : null)
            }
          />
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
