import styles from "./ShopPage.module.css"
import ShopItem from "../../components/ShopItem/ShopItem"
import FloatingCoins from "../../components/Animations/FloatingCoins"
import { useState } from "react"
import { Link } from "react-router-dom"
import Icons from "../../components/Icons"

function ShopPage({coins, updateCoins}) {
    const [animations, setAnimations] = useState([]);

    function handlePurchase(cost) {
        if (coins >= cost) {
            const id = Date.now();
            setAnimations(prev => [...prev, { id, amount: -cost }]);
            updateCoins(prevCoins => prevCoins - cost)
        }
    }

    function removeAnimation(id) {
        setAnimations(prev => prev.filter(anim => anim.id !== id))
    }

    return (
        <div>
            {animations.map(anim => (
                <FloatingCoins 
                    key={anim.id}
                    amount={anim.amount}
                    onComplete={() => removeAnimation(anim.id)}
                />
            ))}
            <div className={styles.balance}>CURRENT BALANCE <br></br><span className={styles.coins}>{coins}</span></div>
            <div className={styles.separator}></div>
            <div className={styles.shopGrid}>
                <Link to="spin" className={styles.shopSpinLink}>
                    <ShopItem title="Spin the Wheel" value="10" iconRef="wheel" onPurchase={() => handlePurchase(10)}/>
                </Link>
                <ShopItem title="YouTube break" value="10" iconRef="longBreak" onPurchase={() => handlePurchase(10)}/>
                <ShopItem title="Chess game" value="10" iconRef="chess" onPurchase={() => handlePurchase(10)} />
                <ShopItem title="Walk" value="10" iconRef="walk" onPurchase={() => handlePurchase(10)}/>
                <ShopItem title="Fancy coffee" value="30" iconRef="coffee" onPurchase={() => handlePurchase(30)}/>
                <ShopItem title="Croissant" value="40" iconRef="croissant" onPurchase={() => handlePurchase(40)}/>
                <ShopItem title="Early finish" value="60" iconRef="earlyFinish" onPurchase={() => handlePurchase(60)}/>
                <ShopItem title="Takeaway" value="100" iconRef="takeaway" onPurchase={() => handlePurchase(100)}/>
                <ShopItem title="Buy something" value="200" iconRef="clothing" onPurchase={() => handlePurchase(200)}/>
            </div>
            <div className={styles.homeButton}><Link to="/">{Icons.home}</Link></div>
            <div className={styles.fightButton}><Link to="../fight">{Icons.swords}</Link></div>
        </div>
    )
}

export default ShopPage