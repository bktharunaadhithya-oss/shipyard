
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { products, getProduct } from "../../data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => (
    <p className="reviews-loading">
      Loading customer reviews...
    </p>
  ),
});

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

// Dynamic SEO metadata for each product
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ShipYard",
      description: "This product could not be found.",
    };
  }

  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <nav className="detail-nav">
        <Link href="/" className="detail-back">
          ← Back to collection
        </Link>

        <Link href="/" className="detail-logo">
          SHIP<span>YARD.</span>
        </Link>
      </nav>

      <section className="detail-container">
        <div className="detail-image-container">
          <span className="detail-image-badge">
            {product.badge}
          </span>

          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="detail-image"
            priority
          />
        </div>

        <div className="detail-content">
          <span className="detail-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="detail-tagline">
            {product.tagline}
          </p>

          <p className="detail-price">
            ${product.price}
          </p>

          <p className="detail-description">
            {product.description}
          </p>

          <div className="detail-divider" />

          <h2>Product highlights</h2>

          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>
                <span>✳</span>
                {spec}
              </li>
            ))}
          </ul>

          <Link href="/" className="detail-button">
            Explore more products <span>↗</span>
          </Link>

          <p className="detail-note">
            Curated essentials. Designed for everyday life.
          </p>
        </div>
      </section>

      <Reviews />
    </main>
  );
}
