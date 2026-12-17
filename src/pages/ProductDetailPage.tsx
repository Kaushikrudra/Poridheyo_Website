import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ALL_SIZES,
  CATEGORY_LABELS,
  PRODUCTS,
  formatINR,
  type ProductSize,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { buildSingleProductWhatsAppUrl } from '../utils/whatsapp';
import { AlponaDivider } from '../components/HeritageOrnaments';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { ProductCard } from '../components/ProductCard';
import './ProductDetailPage.css';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find((item) => item.id === id);

  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState<ProductSize>('M');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setAddedFeedback(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, product]);

  if (!product) {
    return (
      <div className="container section">
        <div className="heritage-surface detail-not-found">
          <h1>Garment Not Found</h1>
          <p>The piece you are looking for is not in our current demo catalogue.</p>
          <Link to="/shop" className="btn btn-primary">
            Back to Collection
          </Link>
        </div>
      </div>
    );
  }

  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  ).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product.id, selectedSize, 1);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 2600);
  };

  return (
    <div className="container section">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`}>
          {CATEGORY_LABELS[product.category]}
        </Link>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="detail-grid">
        <div className="detail-media">
          <ImagePlaceholder
            src={product.image}
            alt={product.name}
            category={product.category}
            label={product.name}
            subLabel={`${product.color} • ${product.fabric}`}
            aspect="detail"
          />
        </div>

        <div className="detail-info heritage-surface">
          <div className="detail-top-tags">
            <span className="detail-category">{CATEGORY_LABELS[product.category]}</span>
            <span className="detail-bengali font-bengali">{product.bengaliTag}</span>
          </div>

          <h1 className="detail-title">{product.name}</h1>
          <div className="detail-price-row">
            <span className="detail-price">{formatINR(product.price)}</span>
            <span className="detail-tax-note">Inclusive of all taxes (Demo)</span>
          </div>

          <p className="detail-description">{product.description}</p>

          <dl className="detail-specs">
            <div>
              <dt>Fabric</dt>
              <dd>{product.fabric}</dd>
            </div>
            <div>
              <dt>Shade</dt>
              <dd>{product.color}</dd>
            </div>
            <div>
              <dt>Occasion</dt>
              <dd>{product.occasion}</dd>
            </div>
          </dl>

          {/* Size Selector S-XXL */}
          <div className="detail-size-block">
            <div className="detail-size-header">
              <span>Select Size</span>
              <span className="detail-size-selected">Selected: {selectedSize}</span>
            </div>

            <div className="detail-size-grid" role="group" aria-label="Select size">
              {ALL_SIZES.map((size) => {
                const available = product.sizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={!available}
                    className={`detail-size-btn ${selectedSize === size ? 'is-selected' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="detail-actions">
            <button type="button" className="btn btn-primary detail-btn-full" onClick={handleAddToCart}>
              {addedFeedback ? 'Added to Bag ✓' : 'Add to Cart'}
            </button>

            <a
              href={buildSingleProductWhatsAppUrl(product, selectedSize)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold detail-btn-full"
            >
              Order on WhatsApp
            </a>

            <button
              type="button"
              className="btn btn-outline detail-btn-full"
              onClick={() => toggleWishlist(product.id)}
            >
              {saved ? 'Saved in Wishlist ♥' : 'Save to Wishlist ♡'}
            </button>
          </div>

          {addedFeedback && (
            <div className="detail-toast" role="status">
              Added <strong>{product.name}</strong> (Size {selectedSize}) to your bag.{' '}
              <Link to="/cart">View Cart →</Link>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="detail-related">
          <AlponaDivider />
          <div className="section-header" style={{ marginTop: '2rem' }}>
            <p className="section-eyebrow">আরও দেখুন</p>
            <h2 className="section-title">More in {CATEGORY_LABELS[product.category]}</h2>
            <div className="gold-ornamental-line" />
          </div>
          <div className="detail-related-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
