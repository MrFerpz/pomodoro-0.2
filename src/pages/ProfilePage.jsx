import { Link } from "react-router-dom"
import styles from "./ProfilePage.module.css"
import Icons from "../components/Icons"

function ProfilePage({stats}) {

    function calcTotal({stats}) {
        let a = 0;
        for (let i = 0; i++; i < stats.sessionRecord.length) {
            a += stats.sessionRecord[i]
        }
        return a
    }

    function calcAverage({stats}) {
        let a = 0;

        if (stats.sessionRecord) {
        for (let i = 0; i++; i < stats.sessionRecord.length) {
            a += stats.sessionRecord[i]
        } 

        if (a !== null || undefined || 0) {
        return (
            a / stats.sessionRecord.length
        )}}
        else return "Complete a session to get your average!"
    }


    return (
        <div>
            <div className={styles.statsGrid}>
            <div className={styles.stat}>
                <div className={styles.statTitle}><b>SESSIONS COMPLETED</b></div>
                {/* <div className={styles.statContent}>{stats.completions}</div> */}
                <div className={styles.statContent}>62</div>
            </div>
            <div className={styles.stat}>
                <div className={styles.statTitle}><b>TOTAL TIME WORKED</b></div>
                <div className={styles.statContent}>28 hours<br/>56 minutes</div>
            </div>
            <div className={styles.stat}>
                <div className={styles.statTitle}><b>DAILY AVERAGE</b></div>
                <div className={styles.statContent}>3 hours<br/>37 minutes</div>
            </div>
            <div className={styles.stat}>
                <div className={styles.statTitle}><b>TOTAL COINS EARNED</b></div>
                <div className={styles.statContent}>744</div>
                {/* <div className={styles.statContent}>{stats.totalCoinsEarned}</div> */}
            </div>
                <div className={styles.homeButton}>
                    <Link to="/">{Icons.home}</Link>
                </div>
                <div className={styles.shopButton}>
                    <Link to="/shop">{Icons.shop}</Link>
                </div>
            </div>
        </div>
    )
}

export default ProfilePage