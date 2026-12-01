import { useState } from 'react';
import {
  Check,
  Sparkles,
  PackageCheck,
  ShoppingBag,
  Ban,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CUSTOM_BOX_PRICE_BHD,
  CUSTOM_GAME_OPTIONS,
  MAIN_DESIGNS,
  READY_MADE_PRICE_BHD,
  SPECIAL_DESIGNS,
  TOKEN_COLOR_OPTIONS,
  type CartItem,
  type DesignOption,
} from '../data/gamePopData';

interface CustomBoxBuilderProps {
  isModalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
  onAddToBag: (item: Omit<CartItem, 'id' | 'quantity'>, orderContact?: string) => void;
}

export function CustomBoxBuilder({
  isModalOpen,
  onOpenModal,
  onCloseModal,
  onAddToBag,
}: CustomBoxBuilderProps) {
  // Q1: 1. Choose your design (Required, 1..47)
  const [selectedDesign, setSelectedDesign] = useState<DesignOption>(MAIN_DESIGNS[0]);

  // Q2: 2. Make it special, choose your design (Optional, 1..24 or null)
  const [selectedSpecial, setSelectedSpecial] = useState<DesignOption | null>(null);

  // Q3: Do you want anything written on it?
  const [customText, setCustomText] = useState('');

  // Q4: What game's? Choose up to 4! (Required, default 4 classics)
  const [selectedGames, setSelectedGames] = useState<string[]>([
    'tic-tac-toe',
    'finger-twister',
    'dominos',
    'card-deck',
  ]);

  // Q5: If you chose Tic tac toe... what colour tokens? Choose two.
  const [selectedTokens, setSelectedTokens] = useState<string[]>(['glitter-red', 'gold']);

  // Q6: Your order name + WhatsApp No. (Required)
  const [orderContact, setOrderContact] = useState('');
  const [contactError, setContactError] = useState(false);

  const hasTicTacToe = selectedGames.includes('tic-tac-toe');

  function toggleGame(gameId: string) {
    setSelectedGames((prev) => {
      if (prev.includes(gameId)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== gameId);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), gameId];
      }
      return [...prev, gameId];
    });
  }

  function toggleTokenColor(colorId: string) {
    setSelectedTokens((prev) => {
      if (prev.includes(colorId)) {
        if (prev.length <= 1) return prev;
        return prev.filter((id) => id !== colorId);
      }
      if (prev.length >= 2) {
        return [prev[1], colorId];
      }
      return [...prev, colorId];
    });
  }

  function handleAddReadyMade() {
    onAddToBag({
      type: 'ready-made',
      title: 'Ready-Made 4-in-1 Pocket Box',
      priceBHD: READY_MADE_PRICE_BHD,
      details: [
        'Includes: Magnetic Tic-Tac-Toe, Finger Twister, Mini Card Deck, Mini Dominoes',
        'Classic Silver Pocket Tin + Signature Confetti Lid',
      ],
    });
  }

  function handleAddCustomBox() {
    if (!orderContact.trim()) {
      setContactError(true);
      return;
    }
    setContactError(false);

    const gameNames = selectedGames
      .map((id) => CUSTOM_GAME_OPTIONS.find((g) => g.id === id)?.name)
      .filter(Boolean)
      .join(', ');

    const tokenNames = selectedTokens
      .map((id) => TOKEN_COLOR_OPTIONS.find((t) => t.id === id)?.name)
      .filter(Boolean)
      .join(' & ');

    const details = [
      `1. Box Design: ${selectedDesign.label}`,
      `2. Special Design: ${selectedSpecial ? selectedSpecial.label : 'None'}`,
      `Written on Box: ${customText.trim() ? `"${customText.trim()}"` : 'Nothing written'}`,
      `Games (${selectedGames.length}/4): ${gameNames}`,
    ];

    if (hasTicTacToe) {
      details.push(`Tic-Tac-Toe Tokens (2): ${tokenNames}`);
    }
    details.push(`Order Name & WhatsApp: ${orderContact.trim()}`);

    onCloseModal();
    onAddToBag(
      {
        type: 'custom',
        title: customText.trim()
          ? `Custom Box (${selectedDesign.label}) — "${customText.trim()}"`
          : `Custom Box (${selectedDesign.label})`,
        priceBHD: CUSTOM_BOX_PRICE_BHD,
        details,
      },
      orderContact.trim()
    );
  }

  return (
    <section id="customize" className="section builder-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Shop Game Pop</span>
          <h2 className="section-title">Choose Your Pocket Game Box</h2>
          <p className="section-subtitle">
            Grab our classic 4-in-1 box ready to ship, or click{' '}
            <strong>Add Custom Game Box to Bag</strong> to pick your design, charms, and games.
          </p>
        </div>

        {/* Clean 2-Card Shop Comparison */}
        <div className="shop-cards-grid">
          <div className="shop-box-card">
            <div className="shop-card-top">
              <span className="ready-pill">Best Seller • Ready to Ship</span>
              <span className="shop-price-tag">{READY_MADE_PRICE_BHD.toFixed(1)} BHD</span>
            </div>
            <h3>Ready-Made 4-in-1 Box</h3>
            <p className="shop-card-desc">
              Pre-packed with all 4 signature pocket games in our classic tin — ready to play
              right out of the box.
            </p>
            <ul className="shop-feature-list">
              <li>
                <Check size={16} color="#e0437f" aria-hidden="true" />
                <span>Magnetic Tic-Tac-Toe + Finger Twister</span>
              </li>
              <li>
                <Check size={16} color="#e0437f" aria-hidden="true" />
                <span>Mini Card Deck + Mini Dominoes</span>
              </li>
              <li>
                <Check size={16} color="#e0437f" aria-hidden="true" />
                <span>Compact 9.5 × 6 cm pocket tin</span>
              </li>
            </ul>
            <button type="button" className="btn btn-secondary shop-card-btn" onClick={handleAddReadyMade}>
              <PackageCheck size={18} aria-hidden="true" />
              <span>Add Ready-Made to Bag — {READY_MADE_PRICE_BHD.toFixed(1)} BHD</span>
            </button>
          </div>

          <div className="shop-box-card is-featured">
            <div className="shop-card-top">
              <span className="ready-pill is-pink">47 Designs + 24 Charms</span>
              <span className="shop-price-tag">{CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD</span>
            </div>
            <h3>Custom Game Box</h3>
            <p className="shop-card-desc">
              Personalize it to the way YOU like to play! Click below to select your box design,
              charms, custom name, and up to 4 games.
            </p>
            <ul className="shop-feature-list">
              <li>
                <Sparkles size={16} color="#e0437f" aria-hidden="true" />
                <span>Choose from 47 outer designs &amp; 24 special charms</span>
              </li>
              <li>
                <Sparkles size={16} color="#e0437f" aria-hidden="true" />
                <span>Pick up to 4 games (incl. Chess, Snakes &amp; Ladders)</span>
              </li>
              <li>
                <Sparkles size={16} color="#e0437f" aria-hidden="true" />
                <span>Custom name/text + Tic-Tac-Toe token colors</span>
              </li>
            </ul>
            <button type="button" className="btn btn-primary shop-card-btn" onClick={onOpenModal}>
              <SlidersHorizontal size={18} aria-hidden="true" />
              <span>Add Custom Game Box to Bag — {CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD</span>
            </button>
          </div>
        </div>
      </div>

      {/* Customizer Modal — Opens Only When User Clicks Custom Game Box */}
      {isModalOpen && (
        <div className="custom-modal-backdrop" role="presentation" onClick={onCloseModal}>
          <div
            className="custom-modal-sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Customize your own game box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="custom-modal-header">
              <div>
                <span className="preview-badge">
                  <Sparkles size={14} aria-hidden="true" /> Customize Your Own Game Box •{' '}
                  {CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD
                </span>
                <h2>Design Your Pocket Box</h2>
              </div>
              <button
                type="button"
                className="icon-close-btn"
                onClick={onCloseModal}
                aria-label="Close customizer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="custom-modal-body">
              <div className="builder-grid">
                {/* Left: Live Pocket Tin Preview */}
                <div className="preview-column">
                  <div className="preview-sticky-card">
                    <div className="preview-header">
                      <span className="preview-badge">
                        <Sparkles size={14} aria-hidden="true" /> Live Custom Box Preview
                      </span>
                      <span className="preview-price">{CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD</span>
                    </div>

                    <div className="tin-preview-stage">
                      <div className="tin-cover-card">
                        <img
                          src={selectedDesign.image}
                          alt={`Selected box design ${selectedDesign.label}`}
                          className="tin-cover-img"
                        />
                        <span className="tin-cover-badge">Design: {selectedDesign.label}</span>

                        {selectedSpecial && (
                          <div className="special-inset-badge">
                            <img
                              src={selectedSpecial.image}
                              alt={`Special design ${selectedSpecial.label}`}
                            />
                            <span>Special {selectedSpecial.label}</span>
                          </div>
                        )}
                      </div>

                      {customText.trim() && (
                        <div className="written-text-preview">
                          <span className="written-label">Written on box:</span>
                          <strong className="script-accent written-value">
                            &ldquo;{customText.trim()}&rdquo;
                          </strong>
                        </div>
                      )}

                      <div className="preview-games-list">
                        <span className="preview-games-heading">
                          Games inside ({selectedGames.length}/4):
                        </span>
                        <div className="preview-chips">
                          {selectedGames.map((id) => {
                            const game = CUSTOM_GAME_OPTIONS.find((g) => g.id === id);
                            return (
                              <span key={id} className="preview-chip">
                                {game?.name}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {hasTicTacToe && (
                        <div className="preview-tokens-row">
                          <span className="preview-games-heading">Tic-Tac-Toe tokens (2):</span>
                          <div className="preview-token-pills">
                            {selectedTokens.map((id) => {
                              const tok = TOKEN_COLOR_OPTIONS.find((t) => t.id === id);
                              if (!tok) return null;
                              return (
                                <span key={tok.id} className="preview-token-pill">
                                  <span
                                    className={`token-dot ${tok.isGlitter ? 'is-glitter' : ''}`}
                                    style={{
                                      backgroundColor: tok.swatch,
                                      borderColor: tok.border ?? 'rgba(59,23,40,0.2)',
                                    }}
                                  />
                                  {tok.name}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary builder-add-btn"
                      onClick={handleAddCustomBox}
                    >
                      <ShoppingBag size={18} aria-hidden="true" />
                      Confirm &amp; Add to Bag — {CUSTOM_BOX_PRICE_BHD.toFixed(1)} BHD
                    </button>
                  </div>
                </div>

                {/* Right: Google Form Parameters */}
                <div className="controls-column">
                  <div className="builder-step-card">
                    <div className="step-title-row">
                      <span className="step-num">1</span>
                      <div>
                        <h3>
                          Choose your design <span className="req-star">*</span>
                        </h3>
                        <p>
                          Pick 1 of 47 outer box designs (Selected:{' '}
                          <strong>{selectedDesign.label}</strong>)
                        </p>
                      </div>
                    </div>

                    <div
                      className="design-picker-scroll"
                      role="radiogroup"
                      aria-label="Choose your design"
                    >
                      <div className="design-picker-grid">
                        {MAIN_DESIGNS.map((design) => {
                          const active = design.id === selectedDesign.id;
                          return (
                            <button
                              key={design.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              className={`design-tile ${active ? 'is-selected' : ''}`}
                              onClick={() => setSelectedDesign(design)}
                            >
                              <img src={design.image} alt={design.label} loading="lazy" />
                              <span className="design-tile-label">{design.label}</span>
                              {active && (
                                <span className="design-check" aria-hidden="true">
                                  <Check size={13} color="#ffffff" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="builder-step-card">
                    <div className="step-title-row">
                      <span className="step-num">2</span>
                      <div>
                        <h3>Make it special, choose your design</h3>
                        <p>
                          Optional charm or accent (
                          {selectedSpecial ? selectedSpecial.label : 'None selected'})
                        </p>
                      </div>
                    </div>

                    <div className="special-header-actions">
                      <button
                        type="button"
                        className={`skip-special-btn ${selectedSpecial === null ? 'is-selected' : ''}`}
                        onClick={() => setSelectedSpecial(null)}
                      >
                        <Ban size={14} aria-hidden="true" />
                        <span>No special design</span>
                      </button>
                    </div>

                    <div
                      className="design-picker-scroll compact-scroll"
                      role="radiogroup"
                      aria-label="Make it special, choose your design"
                    >
                      <div className="design-picker-grid">
                        {SPECIAL_DESIGNS.map((design) => {
                          const active = selectedSpecial?.id === design.id;
                          return (
                            <button
                              key={design.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              className={`design-tile ${active ? 'is-selected' : ''}`}
                              onClick={() => setSelectedSpecial(design)}
                            >
                              <img
                                src={design.image}
                                alt={`Special ${design.label}`}
                                loading="lazy"
                              />
                              <span className="design-tile-label">{design.label}</span>
                              {active && (
                                <span className="design-check" aria-hidden="true">
                                  <Check size={13} color="#ffffff" />
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="builder-step-card">
                    <div className="step-title-row">
                      <span className="step-num">3</span>
                      <div>
                        <h3>Do you want anything written on it?</h3>
                        <p>If so, what? Eg. Game box (optional)</p>
                      </div>
                    </div>

                    <label className="field-label">
                      <span>Custom Text on Box</span>
                      <input
                        type="text"
                        maxLength={32}
                        placeholder="Eg. Game box, Sara's Box, Besties"
                        value={customText}
                        onChange={(e) => setCustomText(e.target.value)}
                        className="text-input"
                      />
                    </label>
                  </div>

                  <div className="builder-step-card">
                    <div className="step-title-row">
                      <span className="step-num">4</span>
                      <div>
                        <h3>
                          What games? Choose up to 4! <span className="req-star">*</span>
                        </h3>
                        <p>Currently selected: {selectedGames.length} of 4</p>
                      </div>
                    </div>

                    <div className="games-check-grid">
                      {CUSTOM_GAME_OPTIONS.map((game) => {
                        const checked = selectedGames.includes(game.id);
                        return (
                          <button
                            key={game.id}
                            type="button"
                            className={`game-pick-btn ${checked ? 'is-selected' : ''}`}
                            onClick={() => toggleGame(game.id)}
                            aria-pressed={checked}
                          >
                            <span className="game-check-box">
                              {checked && <Check size={14} color="#ffffff" aria-hidden="true" />}
                            </span>
                            <div className="game-pick-text">
                              <strong>{game.name}</strong>
                              <span>{game.tagline}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {hasTicTacToe && (
                    <div className="builder-step-card">
                      <div className="step-title-row">
                        <span className="step-num">5</span>
                        <div>
                          <h3>Tic-Tac-Toe token colours — Choose two</h3>
                          <p>Selected: {selectedTokens.length} of 2</p>
                        </div>
                      </div>

                      <div className="token-color-grid">
                        {TOKEN_COLOR_OPTIONS.map((tok) => {
                          const active = selectedTokens.includes(tok.id);
                          return (
                            <button
                              key={tok.id}
                              type="button"
                              className={`token-color-btn ${active ? 'is-selected' : ''}`}
                              onClick={() => toggleTokenColor(tok.id)}
                              aria-pressed={active}
                            >
                              <span
                                className={`token-dot ${tok.isGlitter ? 'is-glitter' : ''}`}
                                style={{
                                  backgroundColor: tok.swatch,
                                  borderColor: tok.border ?? 'rgba(59,23,40,0.22)',
                                }}
                              />
                              <span>{tok.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <div className="builder-step-card">
                    <div className="step-title-row">
                      <span className="step-num">{hasTicTacToe ? '6' : '5'}</span>
                      <div>
                        <h3>
                          Your order name + WhatsApp No. <span className="req-star">*</span>
                        </h3>
                        <p>Required so we can confirm your custom box order</p>
                      </div>
                    </div>

                    <label className="field-label">
                      <span>Order Name &amp; WhatsApp Number</span>
                      <input
                        type="text"
                        placeholder="e.g. Noor • +973 3XXX XXXX"
                        value={orderContact}
                        onChange={(e) => {
                          setOrderContact(e.target.value);
                          if (e.target.value.trim()) setContactError(false);
                        }}
                        className={`text-input ${contactError ? 'has-error' : ''}`}
                      />
                      {contactError && (
                        <span className="field-error">
                          Please enter your order name and WhatsApp number before adding your custom
                          box.
                        </span>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
