import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlponaDivider,
  CornerFloral,
  KolkataSkyline,
} from '../components/HeritageOrnaments';
import './AboutPage.css';

export const AboutPage: React.FC = () => {
  return (
    <div className="container section">
      <div className="section-header">
        <p className="section-eyebrow">পরিদেয় &bull; আমাদের গল্প</p>
        <h1 className="section-title">About Poridheyo</h1>
        <p className="section-subtitle">
          Rooted in Kolkata&apos;s timeless textile traditions, tailored for the modern Bengali
          gentleman.
        </p>
        <div className="gold-ornamental-line" />
      </div>

      <article className="about-story heritage-surface">
        <CornerFloral position="top-left" />
        <CornerFloral position="top-right" />
        <CornerFloral position="bottom-left" />
        <CornerFloral position="bottom-right" />

        <div className="about-story__content">
          <h2 className="about-story__heading">
            From Gariahat Weaves to Park Street Evenings
          </h2>
          <p>
            <strong>Poridheyo (পরিদেয়)</strong> celebrates the quiet dignity of Kolkata menswear
            &mdash; where festive sindoor maroons, warm ivory silks, and breathable Bengal taant
            cotton come together under thoughtful tailoring.
          </p>
          <p>
            Whether it is the crisp rustle of a new kurta on Ashtami morning, the golden glow of
            Gaye Holud in a heritage courtyard, or a refined cotton-linen shirt for an evening adda
            near Victoria Memorial, every piece is designed to feel effortless and personal.
          </p>
        </div>

        <div className="about-pillars">
          <div className="about-pillar">
            <h3 className="font-bengali">বাংলার তাঁত ও কারুকার্য</h3>
            <p>
              Breathable Bengal cottons, hand-block motifs, and subtle kantha-inspired details.
            </p>
          </div>
          <div className="about-pillar">
            <h3 className="font-bengali">উৎসব ও ফর্মাল</h3>
            <p>
              Versatile silhouettes built equally for Biye Bari celebrations and formal workdays.
            </p>
          </div>
          <div className="about-pillar">
            <h3 className="font-bengali">কলকাতার ঐতিহ্য</h3>
            <p>
              Inspired by heritage arches, brass trams, and the timeless charm of the City of Joy.
            </p>
          </div>
        </div>
      </article>

      <AlponaDivider />

      <section className="about-illustration heritage-surface">
        <div className="about-illustration__header">
          <span className="font-bengali about-illustration__tag">তিলোত্তমা কলকাতা</span>
          <h2>Inspired by the Landmarks of Kolkata</h2>
          <p>
            Howrah Bridge over the Hooghly, our beloved heritage Tram, and the marble dome of
            Victoria Memorial.
          </p>
        </div>

        <div className="about-illustration__art">
          <KolkataSkyline tone="dark" opacity={0.82} />
        </div>

        <div className="about-illustration__cta">
          <Link to="/shop" className="btn btn-primary">
            Explore the Collection
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Visit Our Demo Atelier
          </Link>
        </div>
      </section>
    </div>
  );
};
