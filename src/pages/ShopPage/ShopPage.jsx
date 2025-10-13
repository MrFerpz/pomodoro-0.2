import styles from "./ShopPage.module.css"
import ShopItem from "../../components/ShopItem/ShopItem"
import { Link } from "react-router-dom"
import Icons from "../../components/Icons"

function ShopPage({coins, updateCoins}) {
    return (
        <div>
            <div className={styles.balance}>CURRENT BALANCE <br></br><span class={styles.coins}>{coins}</span></div>
            <div className={styles.separator}></div>
            <div className={styles.shopGrid}>
                <Link to="spin" className={styles.shopSpinLink}>
                    <ShopItem title="Spin the Wheel" value="10" iconRef="wheel" updateCoins={updateCoins}/>
                </Link>
                <ShopItem title="YouTube break" value="10" iconRef="longBreak" updateCoins={updateCoins}/>
                <ShopItem title="Chess game" value="10" iconRef="chess" updateCoins={updateCoins}/>
                <ShopItem title="Walk" value="10" iconRef="walk" updateCoins={updateCoins}/>
                <ShopItem title="Fancy coffee" value="30" iconRef="coffee" updateCoins={updateCoins}/>
                <ShopItem title="Croissant" value="40" iconRef="croissant" updateCoins={updateCoins}/>
                <ShopItem title="Early finish" value="60" iconRef="earlyFinish" updateCoins={updateCoins}/>
                <ShopItem title="Takeaway" value="100" iconRef="takeaway" updateCoins={updateCoins}/>
                <ShopItem title="Buy something" value="200" iconRef="clothing" updateCoins={updateCoins}/>
            </div>
            <div className={styles.homeButton}><Link to="/">{Icons.home}</Link></div>
            <div className={styles.fightButton}><Link to="../fight">{Icons.swords}</Link></div>
        </div>
    )
}

export default ShopPage