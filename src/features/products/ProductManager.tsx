import { useState } from "react";
import type { Product } from "../../utils/types";
import ProductForm from "./ProductForm";
import ProductList from "./ProductList";

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);

  const handleAdd = (product: Product) => {
    setProducts([...products, product]);
  };

  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div>
      <h3>Quản lý sản phẩm</h3>
      <ProductForm onAdd={handleAdd} />
      <ProductList products={products} onDelete={handleDelete} />
    </div>
  );
}
