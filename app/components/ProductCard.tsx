
import Link from "next/link";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.id}`} className="product-card">
      <div
        className="product-card-art"
        style={{ backgroundColor: product.accentSoft }}
      >
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        <div className="product-image-overlay" />

        <span className="product-badge">{product.badge}</span>

        <span className="product-art-category">
          {product.category}
        </span>

        <span className="product-card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <div className="product-card-content">
        <div className="product-card-heading">
          <div>
            <span className="product-category">
              {product.category}
            </span>
            <h2 className="product-name">{product.name}</h2>
          </div>

          <span className="product-price">${product.price}</span>
        </div>

        <p className="product-tagline">{product.tagline}</p>

        <div className="product-card-footer">
          <span className="product-card-link">Discover product</span>
          <span className="product-card-plus" aria-hidden="true">
            +
          </span>
        </div>
      </div>
    </Link>
  );
}
