"use client";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function AddProduct() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;
  if (!session) redirect("/login");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      name: e.target.name.value,
      description: e.target.description.value,
      price: e.target.price.value,
    };
    console.log("New Product:", newProduct);
    alert("Product Added!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Add New Product</h1>
      <input type="text" name="name" placeholder="Name" required />
      <textarea name="description" placeholder="Description" required></textarea>
      <input type="number" name="price" placeholder="Price" required />
      <button type="submit">Add Product</button>
    </form>
  );
}
