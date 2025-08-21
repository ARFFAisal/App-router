import Link from "next/link";

const products = [
  { id: 1, name: "Laptop", description: "A fast laptop", price: 1000 },
  { id: 2, name: "Phone", description: "A smart phone", price: 500 },
];

export default function ProductsPage() {
  return (
    <main>
      <h1>Products</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price}
            <Link href={`/products/${p.id}`}> Details </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
