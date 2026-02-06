import { useCollection } from '../data/CollectionContext';
import { CollectionCard } from './CollectionCard';

export function CollectionGrid({ onSelect }) {
    const { collection, collectedIds } = useCollection();

    return (
        <div style={styles.grid}>
            {collection.map(item => {
                const isCollected = collectedIds.includes(item.id);
                return (
                    <div key={item.id} style={styles.gridItem}>
                        <CollectionCard
                            item={item}
                            isCollected={isCollected}
                            onClick={() => onSelect(item)}
                        />
                    </div>
                );
            })}
        </div>
    );
}

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: '24px',
        padding: '20px 0',
    },
    gridItem: {
        height: '100%',
    }
};
