export function CollectionCard({ item, isCollected, onClick }) {
    return (
        <button
            onClick={isCollected ? onClick : undefined}
            style={{
                ...styles.card,
                backgroundColor: isCollected ? 'white' : 'rgba(0,0,0,0.03)',
                border: isCollected ? '1px solid rgba(0,0,0,0.08)' : '1px dashed rgba(0,0,0,0.1)',
                cursor: isCollected ? 'pointer' : 'default',
                transform: isCollected ? 'translateY(0)' : 'scale(0.98)',
                opacity: isCollected ? 1 : 0.7,
            }}
            className={isCollected ? 'animate-fade-in' : ''}
        >
            <div
                style={{
                    ...styles.iconContainer,
                    backgroundColor: isCollected ? item.color : '#ccc',
                    filter: isCollected ? 'none' : 'grayscale(100%)',
                }}
            >
                <span style={{ fontSize: '24px', color: 'white' }}>
                    {isCollected ? '✨' : '?'}
                </span>
            </div>

            <div style={styles.content}>
                <h3 style={{ ...styles.title, color: isCollected ? 'var(--color-text)' : '#999' }}>
                    {isCollected ? item.title : 'Locked Mystery'}
                </h3>
                <p style={styles.subtitle}>
                    {isCollected ? item.subtitle : 'Scan to discover'}
                </p>
            </div>

            {isCollected && (
                <div style={styles.badge}>Collected</div>
            )}
        </button>
    );
}

const styles = {
    card: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: '24px',
        borderRadius: 'var(--radius-md)',
        transition: 'all 0.3s ease',
        position: 'relative',
        height: '100%',
        width: '100%',
        boxShadow: 'var(--shadow-sm)',
    },
    iconContainer: {
        width: '64px',
        height: '64px',
        borderRadius: '50%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: '16px',
        boxShadow: 'var(--shadow-sm)',
    },
    content: {
        width: '100%',
    },
    title: {
        fontSize: '1.1rem',
        marginBottom: '8px',
        fontWeight: '700',
    },
    subtitle: {
        fontSize: '0.9rem',
        color: 'var(--color-text-muted)',
        lineHeight: '1.4',
    },
    badge: {
        position: 'absolute',
        top: '12px',
        right: '12px',
        fontSize: '0.7rem',
        backgroundColor: '#E8F5E9',
        color: '#2E7D32',
        padding: '4px 8px',
        borderRadius: '12px',
        fontWeight: '600',
    }
};
