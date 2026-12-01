import { Sparkles, PackageCheck, Heart, Ruler, ShieldCheck } from 'lucide-react';
import { CUSTOM_BOX_PRICE_BHD, READY_MADE_PRICE_BHD } from '../data/gamePopData';

interface HeroProps {
  onQuickAddReadyMade: () => void;
  onOpenCustomize: () => void;
}

export function Hero({ onQuickAddReadyMade, onOpenCustomize }: HeroProps) {
  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-pill">
            <Heart size={14} fill="currentColor" aria-hidden="true" />
            <span>Small Business in Bahrain 🇧🇭 • Pocket-Sized Fun</span>
          </div>

          <h1 className="hero-title">
            Four mini games packed into one{' '}
            <span className="script-accent hero-script">pocket-sized</span> pink-worthy box.
          </h1>

          <p className="hero-description">
            Carry game night anywhere. Every <strong>Game Pop</strong> tin packs{' '}
            <strong>Tic-Tac-Toe</strong>, <strong>Finger Twister</strong>, a{' '}
            <strong>Mini Card Deck</strong>, and <strong>Mini Dominoes</strong> into a compact
            metal tin — or design your own personalized box from lid to games.
          </p>

          <div className="hero-cta-row">
            <button type="button" className="btn btn-primary" onClick={onOpenCustomize}>
              <Sparkles size={18} aria-hidden="true" />
              <span>Customize Your Box • {CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD</span>
            </button>

            <button type="button" className="btn btn-secondary" onClick={onQuickAddReadyMade}>
              <PackageCheck size={18} aria-hidden="true" />
              <span>Ready-Made • {READY_MADE_PRICE_BHD.toFixed(1)} BHD</span>
            </button>
          </div>

          <div className="hero-facts">
            <div className="fact-chip">
              <Ruler size={16} aria-hidden="true" />
              <span>9.5 × 6 cm (Smaller than a phone)</span>
            </div>
            <div className="fact-chip">
              <ShieldCheck size={16} aria-hidden="true" />
              <span>Magnetic lid board stays put</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="polaroid-hero">
            <div className="washi-tape" aria-hidden="true" />
            <img
              src={`${import.meta.env.BASE_URL}images/box-open.jpg`}
              alt="Open Game Pop pocket tin showing Magnetic Tic-Tac-Toe, Mini Card Deck, Mini Dominoes, and Finger Twister dice"
              className="hero-photo"
            />
            <div className="polaroid-caption">
              <span className="script-accent caption-script">Ready-Made 4-in-1 Box</span>
              <span className="caption-price">4.9 BHD</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
