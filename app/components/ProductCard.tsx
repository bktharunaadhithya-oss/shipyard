
import Image from "next/image";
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
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw"
          className="product-image"
        />

        <div className="product-image-overlay" />

        <span className="product-badge">{product.badge}</span>
        <span className="product-art-category">{product.category}</span>
        <span className="product-card-arrow" aria-hidden="true">
          ↗
        </span>
      </div>

      <div className="product-card-content">
        <div>
          <p className="product-card-category">{product.category}</p>
          <h3 className="product-card-name">{product.name}</h3>
          <p className="product-card-tagline">{product.tagline}</p>
        </div>

        <span className="product-card-price">
          ₹{product.price.toLocaleString("en-IN")}
        </span>
      </div>
    </Link>
  );
}
