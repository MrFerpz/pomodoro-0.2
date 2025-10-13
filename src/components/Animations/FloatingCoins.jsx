import { useEffect, useState } from 'react';
import styles from './FloatingCoins.module.css';

function FloatingCoins({ amount, onComplete }) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            onComplete?.();
        }, 1000);

        return () => clearTimeout(timer);
    }, [onComplete]);

    if (!isVisible) return null;

    return (
        <div className={styles.floatingCoins}>
            {amount > 0 ? '+' : ''}{amount}
        </div>
    );
}

export default FloatingCoins;