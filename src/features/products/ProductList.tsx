import type { Product } from "../../utils/types";
import ProductCard from "./ProductCard";

interface Props {
  products: Product[];
  onDelete: (id: number) => void;
}

export default function ProductList({ products, onDelete }: Props) {
  return (
    <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: "20px" }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onDelete={onDelete} />
      ))}
    </div>
  );
}
