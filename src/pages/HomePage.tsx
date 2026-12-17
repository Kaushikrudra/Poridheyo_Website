import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { BrandLogo } from '../components/BrandLogo';
import { FadeInSection } from '../components/FadeInSection';
import {
  AlponaDivider,
  CornerFloral,
  HeroKolkataBackdrop,
} from '../components/HeritageOrnaments';
import { ImagePlaceholder } from '../components/ImagePlaceholder';
import { ProductCard } from '../components/ProductCard';
import { Tagline } from '../components/Tagline';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const weddingProducts = PRODUCTS.filter((product) => product.featuredWedding).slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__gold-wash" aria-hidden="true" />
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__eyebrow font-bengali">
              পরিদেয় &bull; নতুন সংগ্রহ &bull; বিয়ের মরসুম
            </span>
            <h1 className="hero__title">
              Traditional &amp; Formal Wear, Kolkata Style
            </h1>
            <p className="hero__bengali-sub font-bengali">
              বাঙালির উৎসব, বিয়ের মরসুম ও নিত্যদিনের আভিজাত্যে পরিদেয়-এর হাতের ছোঁয়া।
            </p>
            <p className="hero__copy">
              Discover finely tailored Kurta Pyjama sets and crisp Bengal-cotton shirts crafted for
              Durga Puja mornings, Biye Bari evenings, and everyday Kolkata elegance.
            </p>
            <div className="hero__actions">
              <Link to="/shop" className="btn btn-gold">
                <span>Shop Now</span>
                <span className="font-bengali">&bull; কেনাকাটা করুন</span>
              </Link>
              <Link to="/shop?category=kurta-pyjama" className="btn btn-outline-light">
                Explore Kurta Pyjama
              </Link>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__arch-frame">
              <CornerFloral position="bottom-left" color="#E6BF73" />
              <CornerFloral position="bottom-right" color="#E6BF73" />

              <div className="hero__arch-inner">
                <BrandLogo size="lg" tone="light" showTagline showQuote={false} />
                <Tagline tone="light" size="hero" showOrnaments />
                <div className="hero__arch-divider" />
                <p className="hero__arch-tagline font-bengali">নতুন সংগ্রহ ২০২৬</p>
                <p className="hero__arch-caption">
                  Handcrafted Festive Kurtas &amp; Tailored Cotton Shirts
                </p>
                <div className="hero__arch-slot">
                  <ImagePlaceholder
                    alt="Poridheyo Heritage Menswear Hero Showcase"
                    category="kurta-pyjama"
                    label="Hero Editorial Showcase"
                    subLabel="Swap with festive lookbook photo"
                    aspect="arch"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Scenic Riverfront Band below Hero text & arch so both remain clear */}
        <div className="hero__scenic-stage" aria-hidden="true">
          <HeroKolkataBackdrop />
        </div>
      </section>

      {/* Category Cards */}
      <FadeInSection>
        <section className="section container">
          <div className="section-header">
            <p className="section-eyebrow">নতুন সংগ্রহ &bull; Curated Silhouettes</p>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle">
              Two timeless pillars of the Kolkata gentleman&apos;s wardrobe.
            </p>
            <div className="gold-ornamental-line" />
          </div>

          <div className="category-grid">
            <Link to="/shop?category=kurta-pyjama" className="category-card">
              <CornerFloral position="top-left" />
              <CornerFloral position="bottom-right" />
              <div className="category-card__media">
                <ImagePlaceholder
                  alt="Poridheyo Kurta Pyjama Collection"
                  category="kurta-pyjama"
                  label="Kurta Pyjama"
                  subLabel="Festive Silk & Bengal Taant"
                />
              </div>
              <div className="category-card__body">
                <span className="category-card__tag font-bengali">উৎসব ও বিয়ের মরসুম</span>
                <h3>Kurta Pyjama</h3>
                <p>
                  Sindoor maroons, ivory cotton-silks, and Jamdani borders crafted for weddings
                  and pujas.
                </p>
                <span className="category-card__link">
                  কেনাকাটা করুন &bull; Browse Kurtas →
                </span>
              </div>
            </Link>

            <Link to="/shop?category=shirts" className="category-card">
              <CornerFloral position="top-left" />
              <CornerFloral position="bottom-right" />
              <div className="category-card__media">
                <ImagePlaceholder
                  alt="Poridheyo Shirts Collection"
                  category="shirts"
                  label="Heritage & Formal Shirts"
                  subLabel="Block Prints, Linen & Poplin"
                />
              </div>
              <div className="category-card__body">
                <span className="category-card__tag font-bengali">ফর্মাল ও ক্যাজুয়াল</span>
                <h3>Shirts</h3>
                <p>
                  Breathable Bengal cottons, subtle kantha accents, and sharp Park Street formal
                  tailoring.
                </p>
                <span className="category-card__link">
                  কেনাকাটা করুন &bull; Browse Shirts →
                </span>
              </div>
            </Link>
          </div>
        </section>
      </FadeInSection>

      <AlponaDivider />

      {/* Wedding Season Collection */}
      <FadeInSection>
        <section className="section container">
          <div className="section-header">
            <p className="section-eyebrow">বিয়ের মরসুম &bull; Festive Edit</p>
            <h2 className="section-title">Wedding Season Collection</h2>
            <p className="section-subtitle">
              Signature maroons, antique gold weaves, and crisp celebratory shirts from Rs 1,299.
            </p>
            <div className="gold-ornamental-line" />
          </div>

          <div className="products-grid">
            {weddingProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="section-cta-wrap">
            <Link to="/shop" className="btn btn-primary">
              View All 10 Pieces &bull; <span className="font-bengali">সব সংগ্রহ দেখুন</span>
            </Link>
          </div>
        </section>
      </FadeInSection>

      <AlponaDivider />

      {/* Why Poridheyo */}
      <FadeInSection>
        <section className="section container">
          <div className="section-header">
            <p className="section-eyebrow">কেন পরিদেয়</p>
            <h2 className="section-title">Why Poridheyo</h2>
            <div className="gold-ornamental-line" />
          </div>

          <div className="why-grid">
            <div className="why-card">
              <CornerFloral position="top-right" />
              <div className="why-card__num">01</div>
              <h3>Handcrafted Feel</h3>
              <p>
                Inspired by Bengal&apos;s kantha stitches, wooden block prints, and delicate zari
                plackets for character you can feel in every seam.
              </p>
            </div>

            <div className="why-card">
              <CornerFloral position="top-right" />
              <div className="why-card__num">02</div>
              <h3>Kolkata-Made</h3>
              <p>
                Designed and finished with Kolkata&apos;s climate and culture in mind &mdash;
                lightweight, breathable cottons and rich festive silks.
              </p>
            </div>

            <div className="why-card">
              <CornerFloral position="top-right" />
              <div className="why-card__num">03</div>
              <h3>Festive &amp; Formal</h3>
              <p>
                Transition seamlessly from morning office hours on Park Street to evening
                Ashirbaad and Biye Bari celebrations.
              </p>
            </div>
          </div>
        </section>
      </FadeInSection>
    </div>
  );
};
