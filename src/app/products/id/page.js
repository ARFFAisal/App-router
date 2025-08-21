const products = [
  { id: 1, name: "Laptop", description: "A fast laptop", price: 1000 },
  { id: 2, name: "Phone", description: "A smart phone", price: 500 },
];

export default function ProductDetails({ params }) {
  const product = products.find((p) => p.id == params.id);
  if (!product) return <h1>Product Not Found</h1>;

  return (
    <main>
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
    </main>
  );
}
