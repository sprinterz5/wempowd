import { useState, useEffect } from 'react'
import { CollectionGrid } from './components/CollectionGrid'
import { UnlockModal } from './components/UnlockModal'
import { CollectionProvider, useCollection } from './data/CollectionContext'
import { Header } from './components/Header'

function App() {
  return (
    <CollectionProvider>
      <MainContent />
    </CollectionProvider>
  )
}

function MainContent() {
  const { isComplete, justUnlocked, setJustUnlocked } = useCollection();
  const [selectedItem, setSelectedItem] = useState(null);

  // Handle auto-opening modal when an item is just unlocked
  useEffect(() => {
    if (justUnlocked) {
      setSelectedItem(justUnlocked);
    }
  }, [justUnlocked]);

  const handleClose = () => {
    setSelectedItem(null);
    if (justUnlocked) {
      setJustUnlocked(null);
    }
  };

  return (
    <>
      <Header />
      <main className="container" style={{ paddingBottom: '80px' }}>
        <div style={{ padding: '40px 0', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '16px', color: 'var(--color-primary)' }}>
            Discover Their Stories
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--color-text-muted)' }}>
            Scan QR codes at the event to unlock inspirational stories, profiles, and organizations.
            {isComplete ?
              <span className="animate-fade-in" style={{ display: 'block', marginTop: '12px', color: 'var(--color-secondary)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                🎉 You have collected everything! Go convert your prize!
              </span> :
              " Collect them all to win a prize!"
            }
          </p>
        </div>

        <CollectionGrid onSelect={setSelectedItem} />

        {selectedItem && (
          <UnlockModal
            item={selectedItem}
            onClose={handleClose}
          />
        )}
      </main>
    </>
  )
}

export default App
