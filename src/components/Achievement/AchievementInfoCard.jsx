

import styles from "./AchievementInfoCard.module.css"
import Icons from "../../components/Icons"

export default function AchievementInfoCard({title, desc, completed}) {

    return (
        <div className={styles.card}>
            <div className={styles.title}>{title}</div>
            <div className={styles.desc}>{desc}</div>

            {completed ? 
            (
                <div className={styles.statusCompleted}>
                    <div>{Icons.tick}</div>
                    <div>You have completed this achievement.</div>
                </div>
            ) 
                :
            (
                <div className={styles.statusPending}>
                    <div>{Icons.lock}</div>
                    <div>You have not yet completed this achievement.</div>
                </div>
            )
            }
        </div>
    )
}