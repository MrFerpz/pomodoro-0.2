import styles from "./Achievement.module.css"
import Icons from "../../components/Icons"

function Achievement( { completed }) {
    return (
        <div className={`${styles.achievementObject} ${completed ? styles.completed : ""}`}>
            <div>{Icons.trophy}</div>
        </div>
    )
}

export default Achievement