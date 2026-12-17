import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((product) => wishlist.includes(product.id));

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">পরিদেয় &bull; পছন্দের তালিকা</p>
        <h1 className="section-title">Saved Wishlist</h1>
        <p className="section-subtitle">
          Garments you have saved for upcoming weddings, pujas, and formal occasions.
        </p>
        <div className="gold-ornamental-line" />
      </div>

      {savedProducts.length === 0 ? (
        <div className="cart-empty heritage-surface">
          <h2>No saved garments yet</h2>
          <p>Tap the heart icon on any Kurta Pyjama or Shirt to keep it here.</p>
          <Link to="/shop" className="btn btn-primary">
            Browse Collection
          </Link>
        </div>
      ) : (
        <div className="shop-grid">
          {savedProducts.map((product) => (
            <div key={product.id} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              <ProductCard product={product} />
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => addToCart(product.id, product.sizes[0], 1)}
              >
                Quick Add to Bag (Size {product.sizes[0]})
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
