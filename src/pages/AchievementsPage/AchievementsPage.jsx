import styles from "./AchievementsPage.module.css"
import Achievement from "../../components/Achievement/Achievement"
import { Link } from "react-router-dom"
import Icons from "../../components/Icons"

function AchievementsPage() {
    return (
        <div>
            <div className={styles.homeButton}><Link to="/">{Icons.home}</Link></div>
        <div className={styles.achievementsGrid}>
            {Array.from({length : 24}).map((_, i) => (
                <Achievement key={i}/>
            ))}
            </div>
        </div>
    )
}

export default AchievementsPage