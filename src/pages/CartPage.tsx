import React from 'react';
import { Link } from 'react-router-dom';
import { formatINR } from '../data/products';
import { useStore } from '../context/StoreContext';
import { buildCartWhatsAppUrl } from '../utils/whatsapp';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import './CartPage.css';

export const CartPage: React.FC = () => {
  const { cart, getProductById, updateQuantity, removeFromCart, clearCart, cartSubtotal } =
    useStore();

  const resolvedItems = cart
    .map((item) => {
      const product = getProductById(item.productId);
      return product ? { item, product } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">পরিদেয় &bull; কেনাকাটার ঝুলি</p>
        <h1 className="section-title">Your Shopping Bag</h1>
        <p className="section-subtitle">
          Review your selected pieces and place your demo order effortlessly on WhatsApp.
        </p>
        <div className="gold-ornamental-line" />
      </div>

      {resolvedItems.length === 0 ? (
        <div className="cart-empty heritage-surface">
          <h2>Your bag is currently empty</h2>
          <p>Explore our Kurta Pyjama sets and Kolkata cotton shirts to begin your order.</p>
          <Link to="/shop" className="btn btn-primary">
            Explore Collection &bull; <span className="font-bengali">কেনাকাটা করুন</span>
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {resolvedItems.map(({ item, product }) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="cart-item heritage-surface"
              >
                <Link to={`/product/${product.id}`} className="cart-item__thumb">
                  <ImagePlaceholder
                    src={product.image}
                    alt={product.name}
                    category={product.category}
                    label={product.name}
                    aspect="portrait"
                  />
                </Link>

                <div className="cart-item__details">
                  <div className="cart-item__top">
                    <div>
                      <span className="cart-item__bengali font-bengali">
                        {product.bengaliTag}
                      </span>
                      <h3 className="cart-item__title">
                        <Link to={`/product/${product.id}`}>{product.name}</Link>
                      </h3>
                      <p className="cart-item__meta">
                        Size: <strong>{item.size}</strong> &bull; {formatINR(product.price)} each
                      </p>
                    </div>
                    <strong className="cart-item__line-total">
                      {formatINR(product.price * item.quantity)}
                    </strong>
                  </div>

                  <div className="cart-item__controls">
                    <div className="qty-stepper" aria-label={`Quantity for ${product.name}`}>
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.productId, item.size, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="cart-remove-btn"
                      onClick={() => removeFromCart(item.productId, item.size)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary heritage-surface">
            <h2>Order Summary</h2>
            <div className="cart-summary__row">
              <span>Items Subtotal</span>
              <strong>{formatINR(cartSubtotal)}</strong>
            </div>
            <div className="cart-summary__row">
              <span>Kolkata Delivery (Demo)</span>
              <span>Complimentary</span>
            </div>

            <div className="cart-summary__total">
              <span>Estimated Total</span>
              <strong>{formatINR(cartSubtotal)}</strong>
            </div>

            <a
              href={buildCartWhatsAppUrl(resolvedItems, cartSubtotal)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary cart-summary__checkout"
            >
              Checkout on WhatsApp
            </a>

            <button
              type="button"
              className="btn btn-outline cart-summary__clear"
              onClick={clearCart}
            >
              Clear Bag
            </button>

            <p className="cart-summary__note">
              Clicking &ldquo;Checkout on WhatsApp&rdquo; opens a pre-filled message with all
              items, sizes, quantities, and subtotal. No payment gateway is connected in this demo.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
};
