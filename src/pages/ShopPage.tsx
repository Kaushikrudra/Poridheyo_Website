import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ALL_SIZES,
  PRODUCTS,
  type ProductCategory,
  type ProductSize,
} from '../data/products';
import { AlponaDivider } from '../components/HeritageOrnaments';
import { ProductCard } from '../components/ProductCard';
import './ShopPage.css';

type CategoryFilter = 'all' | ProductCategory;
type SizeFilter = 'all' | ProductSize;
type SortOption = 'featured' | 'price-asc' | 'price-desc';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');

  const activeCategory: CategoryFilter =
    paramCategory === 'kurta-pyjama' || paramCategory === 'shirts' ? paramCategory : 'all';

  const [activeSize, setActiveSize] = useState<SizeFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const handleCategoryChange = (category: CategoryFilter) => {
    if (category === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = useMemo(() => {
    const list = PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (activeSize !== 'all' && !product.sizes.includes(activeSize)) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, activeSize, sortBy]);

  const resetFilters = () => {
    handleCategoryChange('all');
    setActiveSize('all');
    setSortBy('featured');
  };

  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">পরিদেয় &bull; নতুন সংগ্রহ</p>
        <h1 className="section-title">The Poridheyo Collection</h1>
        <p className="section-subtitle">
          Explore Kolkata-tailored Kurta Pyjama sets and breathable Bengal-cotton shirts.
        </p>
        <div className="gold-ornamental-line" />
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="shop-controls heritage-surface">
        <div className="shop-controls__group">
          <span className="shop-controls__label">Category</span>
          <div className="shop-pills" role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`shop-pill ${activeCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange('all')}
            >
              All ({PRODUCTS.length})
            </button>
            <button
              type="button"
              className={`shop-pill ${activeCategory === 'kurta-pyjama' ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange('kurta-pyjama')}
            >
              Kurta Pyjama
            </button>
            <button
              type="button"
              className={`shop-pill ${activeCategory === 'shirts' ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange('shirts')}
            >
              Shirts
            </button>
          </div>
        </div>

        <div className="shop-controls__group">
          <span className="shop-controls__label">Size</span>
          <div className="shop-pills" role="group" aria-label="Filter by size">
            <button
              type="button"
              className={`shop-pill ${activeSize === 'all' ? 'is-active' : ''}`}
              onClick={() => setActiveSize('all')}
            >
              All Sizes
            </button>
            {ALL_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                className={`shop-pill ${activeSize === size ? 'is-active' : ''}`}
                onClick={() => setActiveSize(size)}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <div className="shop-controls__group shop-controls__sort">
          <label htmlFor="shop-sort" className="shop-controls__label">
            Sort by Price
          </label>
          <select
            id="shop-sort"
            className="shop-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
          >
            <option value="featured">Featured Heritage Edit</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="shop-meta">
        <span>
          Showing <strong>{filteredProducts.length}</strong> garment
          {filteredProducts.length === 1 ? '' : 's'}
        </span>
        {(activeCategory !== 'all' || activeSize !== 'all' || sortBy !== 'featured') && (
          <button type="button" className="shop-reset-link" onClick={resetFilters}>
            Reset Filters
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="shop-empty heritage-surface">
          <h3>No garments match your selected filters.</h3>
          <p>Try resetting size or category filters to explore our full Kolkata edit.</p>
          <button type="button" className="btn btn-primary" onClick={resetFilters}>
            Show All Products
          </button>
        </div>
      ) : (
        <div className="shop-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div style={{ marginTop: '3rem' }}>
        <AlponaDivider />
      </div>
    </div>
  );
};
