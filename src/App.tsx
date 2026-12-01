import { useEffect, useState } from 'react';
import { CheckCircle2, ShoppingBag, Sparkles } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GamesShowcase } from './components/GamesShowcase';
import { MiniArcade } from './components/MiniArcade';
import { CustomBoxBuilder } from './components/CustomBoxBuilder';
import { OccasionsAndFaq } from './components/OccasionsAndFaq';
import { OrderBagDrawer } from './components/OrderBagDrawer';
import { Footer } from './components/Footer';
import { READY_MADE_PRICE_BHD, type CartItem } from './data/gamePopData';
import './App.css';

export function App() {
  const [bagItems, setBagItems] = useState<CartItem[]>([]);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [savedContact, setSavedContact] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsBagOpen(false);
        setIsCustomModalOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  function showToast(msg: string) {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  }

  function addToBag(newItem: Omit<CartItem, 'id' | 'quantity'>, orderContact?: string) {
    if (orderContact) {
      setSavedContact(orderContact);
    }
    setBagItems((prev) => {
      if (newItem.type === 'ready-made') {
        const existing = prev.find((i) => i.type === 'ready-made');
        if (existing) {
          return prev.map((i) =>
            i.id === existing.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        }
      }
      return [
        ...prev,
        {
          ...newItem,
          id: `${newItem.type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          quantity: 1,
        },
      ];
    });
    showToast(`Added "${newItem.title}" to your bag!`);
    setIsBagOpen(true);
  }

  function handleQuickAddReadyMade() {
    addToBag({
      type: 'ready-made',
      title: 'Ready-Made 4-in-1 Pocket Box',
      priceBHD: READY_MADE_PRICE_BHD,
      details: [
        'Includes: Magnetic Tic-Tac-Toe, Finger Twister, Mini Card Deck, Mini Dominoes',
        'Classic Silver Pocket Tin + Signature Confetti Lid',
      ],
    });
  }

  function updateQuantity(id: string, delta: number) {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: string) {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  }

  const totalCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalBHD = bagItems.reduce((sum, item) => sum + item.priceBHD * item.quantity, 0);

  return (
    <div className="app-shell">
      <Navbar bagCount={totalCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        <Hero
          onQuickAddReadyMade={handleQuickAddReadyMade}
          onOpenCustomize={() => setIsCustomModalOpen(true)}
        />
        <GamesShowcase />
        <MiniArcade />
        <CustomBoxBuilder
          isModalOpen={isCustomModalOpen}
          onOpenModal={() => setIsCustomModalOpen(true)}
          onCloseModal={() => setIsCustomModalOpen(false)}
          onAddToBag={addToBag}
        />
        <OccasionsAndFaq />
      </main>

      <Footer />

      {/* Mobile Sticky Bottom Bar */}
      <div className="mobile-bottom-bar" role="region" aria-label="Quick mobile actions">
        <button
          type="button"
          className="btn btn-secondary btn-sm mobile-bar-btn"
          onClick={() => setIsCustomModalOpen(true)}
        >
          <Sparkles size={16} aria-hidden="true" />
          <span>Custom Box</span>
        </button>
        <button
          type="button"
          className="btn btn-primary btn-sm mobile-bar-btn"
          onClick={() => setIsBagOpen(true)}
        >
          <ShoppingBag size={16} aria-hidden="true" />
          <span>
            Bag ({totalCount}) {totalCount > 0 ? `• ${totalBHD.toFixed(1)} BHD` : ''}
          </span>
        </button>
      </div>

      <OrderBagDrawer
        isOpen={isBagOpen}
        items={bagItems}
        initialContact={savedContact}
        onClose={() => setIsBagOpen(false)}
        onUpdateQty={updateQuantity}
        onRemove={removeItem}
      />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <CheckCircle2 size={18} color="#4ade80" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
