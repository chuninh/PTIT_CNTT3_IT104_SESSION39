import type { Product } from "../../utils/types";

interface Props {
  product: Product;
  onDelete: (id: number) => void;
}

export default function ProductCard({ product, onDelete }: Props) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "10px",
        width: "200px",
        textAlign: "center",
      }}
    >
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "100%", height: "150px", objectFit: "cover" }}
      />
      <h4>
        {product.name} - {product.price} đ
      </h4>
      <p>{product.description}</p>
      <button
        style={{ color: "red", cursor: "pointer", border: "none", background: "transparent" }}
        onClick={() => onDelete(product.id)}
      >
        Xóa
      </button>
    </div>
  );
}
