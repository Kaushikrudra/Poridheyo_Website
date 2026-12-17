import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORY_LABELS, formatINR, type Product } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ImagePlaceholder } from './ImagePlaceholder';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link to={`/product/${product.id}`} className="product-card__media-link">
          <ImagePlaceholder
            src={product.image}
            alt={product.name}
            category={product.category}
            label={product.name}
            subLabel={product.color}
            aspect="portrait"
          />
        </Link>

        <span className="product-card__bengali-pill font-bengali">
          {product.bengaliTag}
        </span>

        <button
          type="button"
          className={`product-card__wish-btn ${saved ? 'is-saved' : ''}`}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product.id)}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill={saved ? 'currentColor' : 'none'}>
            <path
              d="M12 21s-7.2-4.6-9.4-8.8C.9 8.9 2.7 5.2 6.2 4.6c2-.3 4 .6 5.8 2.4 1.8-1.8 3.8-2.7 5.8-2.4 3.5.6 5.3 4.3 3.6 7.6C19.2 16.4 12 21 12 21z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <div className="product-card__body">
        <span className="product-card__category">
          {CATEGORY_LABELS[product.category]}
        </span>
        <h3 className="product-card__title">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-card__fabric">{product.fabric}</p>

        <div className="product-card__footer">
          <span className="product-card__price">{formatINR(product.price)}</span>
          <Link to={`/product/${product.id}`} className="product-card__cta">
            View Details →
          </Link>
        </div>
      </div>
    </article>
  );
};
