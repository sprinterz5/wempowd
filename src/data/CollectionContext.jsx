import { createContext, useContext, useState, useEffect } from 'react';
import { StorageManager } from '../utils/storage';
import { COLLECTIONS } from '../data/collections';

const CollectionContext = createContext();

export const CollectionProvider = ({ children }) => {
    const [collectedIds, setCollectedIds] = useState([]);
    const [justUnlocked, setJustUnlocked] = useState(null); // For showing modal/animation

    useEffect(() => {
        // 1. Load initial state
        const saved = StorageManager.getCollected();
        setCollectedIds(saved);

        // 2. Check URL for new unlocks
        const params = new URLSearchParams(window.location.search);
        const unlockId = params.get('collect');

        if (unlockId) {
            // Validate ID exists in our DB
            const itemExists = COLLECTIONS.find(c => c.id === unlockId);

            if (itemExists) {
                if (!saved.includes(unlockId)) {
                    const updated = StorageManager.addCollected(unlockId);
                    setCollectedIds(updated);
                    setJustUnlocked(itemExists);
                } else {
                    // Already collected, but maybe show it anyway?
                    // Let's show it anyway so they can see what they scanned
                    setJustUnlocked(itemExists);
                }
            }

            // Clean URL without refresh
            window.history.replaceState({}, document.title, window.location.pathname);
        }
    }, []);

    const totalItems = COLLECTIONS.length;
    const collectedCount = collectedIds.length;
    const isComplete = collectedCount === totalItems && totalItems > 0;

    const value = {
        collectedIds,
        isComplete,
        justUnlocked,
        setJustUnlocked, // To close modal
        totalItems,
        collectedCount,
        collection: COLLECTIONS
    };

    return (
        <CollectionContext.Provider value={value}>
            {children}
        </CollectionContext.Provider>
    );
};

export const useCollection = () => {
    const context = useContext(CollectionContext);
    if (!context) {
        throw new Error('useCollection must be used within a CollectionProvider');
    }
    return context;
};
