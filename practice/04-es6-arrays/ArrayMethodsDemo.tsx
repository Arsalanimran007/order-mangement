"use client";

const products = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Mouse", price: 25, inStock: true },
  { id: 3, name: "Keyboard", price: 80, inStock: false },
  { id: 4, name: "Monitor", price: 350, inStock: true },
];

export function ArrayMethodsDemo() {
  // map — names list
  const names = products.map((p) => p.name);

  // filter — in stock only
  const inStock = products.filter((p) => p.inStock);

  // find — first expensive item
  const expensive = products.find((p) => p.price > 500);

  // spread — copy + add new
  const withHeadphones = [...products, { id: 5, name: "Headphones", price: 60, inStock: true }];

  // destructuring
  const [first, second] = names;
  const { name: topName, price: topPrice } = products[0];

  // nullish coalescing
  const discount: number | null = null;
  const finalDiscount = discount ?? 10;

  // reduce — total price of in-stock products
  const totalInStock = inStock.reduce((sum, p) => sum + p.price, 0);

  return (
    <div style={{ border: "2px solid orange", padding: "16px", fontSize: "14px" }}>
      <p><strong>ES6 + ARRAY METHODS</strong></p>

      <p style={{ marginTop: "12px" }}><strong>map →</strong> {names.join(", ")}</p>
      <p><strong>filter (inStock) →</strong> {inStock.map((p) => p.name).join(", ")}</p>
      <p><strong>find (&gt;500) →</strong> {expensive?.name ?? "none"}</p>
      <p><strong>spread count →</strong> {withHeadphones.length} products</p>
      <p><strong>destructure →</strong> first: {first}, second: {second}</p>
      <p><strong>object destructure →</strong> {topName} = ${topPrice}</p>
      <p><strong>?? default →</strong> discount: {finalDiscount}%</p>
      <p><strong>reduce (inStock total) →</strong> ${totalInStock}</p>
    </div>
  );
}
