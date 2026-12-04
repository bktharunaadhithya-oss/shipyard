
// app/page.tsx

"use client";
import { products } from "./data/products";
import { useState } from "react";
import ProductCard from "./components/ProductCard";

const categories = [
  "All",
  "Sneakers",
  "Audio",
  "Wearables",
  "Gadgets",
] as const;

type CategoryFilter = (typeof categories)[number];

export default function HomePage() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  return (
    <main className="site-shell">

      {/* Navigation */}
      <nav className="navbar">
        <a href="/" className="brand">
          <span className="brand-symbol">S.</span>
          <span>SHIPYARD<span className="brand-dot">.</span></span>
        </a>

        <div className="nav-links">
          <a href="#home" className="nav-link active-nav">
            Home
          </a>
          <a href="#collection" className="nav-link">
            Collection
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
        </div>

        <a href="#collection" className="nav-cta">
          Explore store <span>↗</span>
        </a>
      </nav>

      {/* Hero section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-line" />
            THE EVERYDAY EDIT · VOL. 01
          </div>

          <h1 className="hero-title">
            Good gear.
            <br />
            <span>Better living.</span>
          </h1>

          <p className="hero-description">
            Thoughtfully picked essentials for people who
            move differently, think creatively and live
            beyond ordinary.
          </p>

          <div className="hero-actions">
            <a href="#collection" className="hero-button">
              Explore collection <span>↗</span>
            </a>

            <span className="hero-note">
              CURATED FOR THE CURIOUS.
            </span>
          </div>

          <div className="hero-bottom">
            <span>01 — DISCOVER</span>
            <span>02 — EXPERIENCE</span>
            <span>03 — REPEAT</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="hero-sticker">
            <span>THE</span>
            <strong>GOOD</strong>
            <span>STUFF.</span>
          </div>

          <div className="hero-product">
            <span className="hero-product-emoji">👟</span>
          </div>

          <div className="hero-floating-card">
            <span className="floating-card-label">
              EDITOR'S PICK
            </span>
            <strong>Velocity X1</strong>
            <span>Performance meets everyday.</span>
            <span className="floating-card-price">$149</span>
          </div>

          <span className="hero-side-text">
            MADE FOR YOUR EVERYDAY →
          </span>
        </div>

        <div className="hero-index">S / 001</div>
      </section>

      {/* Collection section */}
      <section className="collection-section" id="collection">
        <div className="collection-top">
          <div>
            <span className="section-eyebrow">
              THE SHIPYARD SELECTION
            </span>

            <h2 className="collection-title">
              Find your <span>next favourite.</span>
            </h2>

            <p className="collection-description">
              Less ordinary. More extraordinary. Discover
              things worth making room for.
            </p>
          </div>

          <div className="collection-count">
            <strong>0{filteredProducts.length}</strong>
            <span>PRODUCTS<br />AVAILABLE</span>
          </div>
        </div>

        {/* Category filters */}
        <div className="filter-bar">
          <div className="filter-list">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`filter-button ${
                  activeCategory === category ? "filter-active" : ""
                }`}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <span className="filter-result">
            SHOWING {filteredProducts.length} ITEMS
          </span>
        </div>

        {/* Product grid */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="empty-state">
            No products found in this category.
          </p>
        )}
      </section>

      {/* About / brand section */}
      <section className="brand-section" id="about">
        <div className="brand-section-number">S / ABOUT</div>

        <div className="brand-section-content">
          <span className="section-eyebrow">
            A DIFFERENT KIND OF STORE
          </span>

          <h2>
            Not more stuff.
            <br />
            <span>Just better choices.</span>
          </h2>

          <p>
            ShipYard brings together everyday essentials
            with thoughtful design, useful features and
            a little personality. Good things should feel
            good to use.
          </p>
        </div>

        <div className="brand-section-mark">S.</div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="footer-brand">
          SHIPYARD<span>.</span>
        </a>

        <p>GOOD GEAR FOR THE WAY YOU LIVE.</p>

        <a href="#home" className="footer-top">
          BACK TO TOP ↑
        </a>

        <div className="footer-bottom">
          <span>© 2026 SHIPYARD STUDIO</span>
          <span>BUILT WITH PURPOSE. DESIGNED TO EXPLORE.</span>
        </div>
      </footer>

    </main>
  );
}
