"use client";

import { useState, useEffect } from "react";
import { Input, Textarea } from "@heroui/input";
import { Button } from "@heroui/button";

export default function ProductManagementPage() {
  const [products, setProducts] = useState([]);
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
  const [editId, setEditId] = useState<string | null>(null);

  const fetchProducts = async () => {
    const res = await fetch("/api/products");
    setProducts(await res.json());
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddOrUpdate = async () => {
    if (editId) {
      await fetch(`/api/products/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      setEditId(null);
    } else {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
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
    fetchProducts();
  };

  const handleEdit = (product: any) => {
    setEditId(product._id);
    setFormData(product);
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    fetchProducts();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Products</h1>
      <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input label="Product Name" name="name" value={formData.name} onChange={handleChange} />
        <Input label="Category" name="category" value={formData.category} onChange={handleChange} />
        <Input label="Sub Category" name="subCategory" value={formData.subCategory} onChange={handleChange} />
        <Input label="Price" name="price" value={formData.price} onChange={handleChange} />
        <Input label="Unit (kg/g/grams/piece/dozen)" name="unit" value={formData.unit} onChange={handleChange} />
        <Input label="Farmer Name" name="farmerName" value={formData.farmerName} onChange={handleChange} />
        <Textarea label="Farmer Details" name="farmerDetails" value={formData.farmerDetails} onChange={handleChange} />
        <Textarea label="Product Details" name="productDetails" value={formData.productDetails} onChange={handleChange} />
        <Input label="Image URL (Cloudinary)" name="image" value={formData.image} onChange={handleChange} />
        <Button color="primary" onClick={handleAddOrUpdate}>
          {editId ? "Update Product" : "Add Product"}
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product: any) => (
          <div key={product._id} className="bg-white shadow rounded-lg p-4">
            <img src={product.image} alt={product.name} className="w-full h-48 object-cover rounded" />
            <h2 className="text-lg font-semibold mt-2">{product.name}</h2>
            <p className="text-gray-600">{product.price} / {product.unit}</p>
            <p className="text-gray-500">{product.farmerName}</p>
            <Button color="secondary" onClick={() => handleEdit(product)}>Modify</Button>
            <Button color="danger" onClick={() => handleDelete(product._id)}>Delete</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
