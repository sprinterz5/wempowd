import { useEffect } from 'react';

export function UnlockModal({ item, onClose }) {
    useEffect(() => {
        // Prevent scrolling when modal is open
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

    if (!item) return null;

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={e => e.stopPropagation()}>
                <button style={styles.closeButton} onClick={onClose}>&times;</button>

                <div style={{ ...styles.header, backgroundColor: item.color }}>
                    <h2 style={styles.title}>{item.title}</h2>
                    <span style={styles.typeBadge}>{item.type.toUpperCase()}</span>
                </div>

                <div style={styles.body}>
                    <blockquote style={styles.quote}>
                        <em>{item.quote || item.subtitle}</em>
                    </blockquote>

                    <img
                        src={item.image || `https://placehold.co/600x400/${item.color.replace('#', '')}/FFFFFF?text=${encodeURIComponent(item.title)}`}
                        alt={item.title}
                        style={styles.image}
                    />

                    <p style={styles.description}>{item.description}</p>

                    {item.action && (
                        <div style={styles.actionBox}>
                            <strong>Action: </strong> {item.action}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px',
        animation: 'fadeIn 0.2s ease-out',
    },
    modal: {
        backgroundColor: 'white',
        borderRadius: 'var(--radius-lg)',
        width: '100%',
        maxWidth: '500px',
        maxHeight: '90vh',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: 'var(--shadow-lg)',
    },
    closeButton: {
        position: 'absolute',
        top: '10px',
        right: '10px',
        background: 'rgba(0,0,0,0.2)',
        color: 'white',
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        fontSize: '20px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
        border: 'none',
        cursor: 'pointer',
    },
    header: {
        padding: '40px 24px 24px',
        color: 'white',
    },
    title: {
        margin: 0,
        fontSize: '1.8rem',
        color: 'white',
    },
    typeBadge: {
        fontSize: '0.7rem',
        opacity: 0.8,
        letterSpacing: '1px',
        marginTop: '8px',
        display: 'inline-block',
    },
    body: {
        padding: '24px',
    },
    quote: {
        fontSize: '1.2rem',
        color: 'var(--color-primary)',
        marginBottom: '20px',
        borderLeft: '4px solid var(--color-secondary)',
        paddingLeft: '16px',
        margin: '0 0 20px 0',
    },
    image: {
        width: '100%',
        borderRadius: 'var(--radius-sm)',
        marginBottom: '20px',
        objectFit: 'cover',
        height: '200px',
    },
    description: {
        color: 'var(--color-text)',
        fontSize: '1rem',
        lineHeight: '1.7',
    },
    actionBox: {
        marginTop: '20px',
        padding: '16px',
        backgroundColor: '#E3F2FD',
        borderRadius: 'var(--radius-sm)',
        color: '#0D47A1',
    }
};
