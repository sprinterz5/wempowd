import { useCollection } from '../data/CollectionContext';

export function Header() {
    const { collectedCount, totalItems } = useCollection();
    const progress = (collectedCount / totalItems) * 100;

    return (
        <header style={styles.header}>
            <div className="container" style={styles.container}>
                <div>
                    <h1 style={styles.title}>Empowerment Hunt</h1>
                </div>

                <div style={styles.progressContainer}>
                    <div style={styles.progressText}>
                        {collectedCount} / {totalItems} Collected
                    </div>
                    <div style={styles.progressBarBg}>
                        <div
                            style={{
                                ...styles.progressBarFill,
                                width: `${progress}%`
                            }}
                        />
                    </div>
                </div>
            </div>
        </header>
    );
}

const styles = {
    header: {
        padding: '24px 0',
        backgroundColor: 'var(--color-bg)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        borderBottom: '1px solid rgba(0,0,0,0.05)',
    },
    container: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontSize: '1.5rem',
        fontWeight: '700',
        color: 'var(--color-primary)',
        margin: 0,
    },
    progressContainer: {
        width: '150px',
    },
    progressText: {
        fontSize: '0.85rem',
        color: 'var(--color-text-muted)',
        textAlign: 'right',
        marginBottom: '4px',
        fontWeight: '600',
    },
    progressBarBg: {
        width: '100%',
        height: '8px',
        backgroundColor: '#eee',
        borderRadius: '4px',
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: 'var(--color-secondary)',
        transition: 'width 0.5s ease-out',
    }
};
