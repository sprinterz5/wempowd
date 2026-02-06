const STORAGE_KEY = 'we_scavenger_hunt_progress';

export const StorageManager = {
    getCollected: () => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch (e) {
            console.error('Failed to parse storage', e);
            return [];
        }
    },

    addCollected: (id) => {
        const current = StorageManager.getCollected();
        if (!current.includes(id)) {
            const updated = [...current, id];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            return updated;
        }
        return current;
    },

    reset: () => {
        localStorage.removeItem(STORAGE_KEY);
    }
};
