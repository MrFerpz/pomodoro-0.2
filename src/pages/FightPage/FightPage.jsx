import Timer from "../../components/Timer/Timer"
import { Link } from "react-router-dom"
import Icons from "../../components/Icons"
import styles from "./FightPage.module.css"
import { useState } from "react";
// import axios from "axios";

function FightPage({updateStats, updateCoins, coins}) {
    // const [prompt, setPrompt] = useState("");
    // const [output, setOutput] = useState("");
    const [isTimerComplete, setIsTimerComplete] = useState(false);
    const [coinGain, setCoinGain] = useState(0);
    const [toastTime, setToastTime] = useState(false);

        function onComplete() {
            setIsTimerComplete(true);
        }

        function closeCompletionCard() {
            setIsTimerComplete(false);
            setToastTime(true);
        }

    //   async function submitPrompt() {
    //     try {
    //         const res = await axios.post("http://localhost:3001/api/generate", {
    //             message: "Jenkins has been on a mission. Summarise how it went in under 50 words. Think in the world of a roguelike dungeoncrawler."
    //         });
    //         const output = res.data.message;
    //         console.log(output);
    //         setOutput(output);
    //     } catch(err) {
    //         console.log(err)
    //     }
    //   }

    // submitPrompt();

    return (
        <div>
            <div className={styles.homeButton}><Link to="/">{Icons.home}</Link></div>
            <div className={styles.shopButton}><Link to="../shop">{Icons.shop}</Link></div>
            <div className={styles.focusUp}>Send <b>Jenkins</b> on a mission. Focus up!</div>
            <Timer updateStats={updateStats} updateCoins={updateCoins} coins={coins} onComplete={onComplete} onCoinGain={(coinsEarned) => setCoinGain(coinsEarned)}/>

            {isTimerComplete ? (
                <div className={styles.completionCardBackground}>
                    <div className={styles.completionCard}>
                        <div className={styles.cancelBtn} onClick={closeCompletionCard}>{Icons.cross}</div>
                        <div className={styles.title}>Mission Summary</div>
                        {/* <div>{output}</div> */}
                        <div className={styles.subtitle}><b>Jenkins</b> has returned from his mission.</div>
                        <div className={styles.fightResultsContainer}>
                            <div className={styles.results}>
                                <div>{Icons.skull}</div>
                                <div className={styles.monstersNumber}><b>7</b></div>
                                <div className={styles.resultsText}>monsters slain</div>
                            </div>
                            <div className={styles.results}>
                                <div>{Icons.xp}</div>
                                <div className={styles.xpNumber}><b>24</b></div>
                                <div className={styles.resultsText}>XP gained</div>
                            </div>
                            <div className={styles.results}>
                                <div>{Icons.bigCoin}</div>
                                <div className={styles.coinsNumber}><b>{coinGain}</b></div>
                                <div className={styles.resultsText}>coins earned</div>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (<></>) }

            {toastTime && (
                <Link to="/achievements" className={styles.achievementToastCard} onAnimationEnd={() => setToastTime(false)}>
                    <div>{Icons.trophy}</div>
                    <div className={styles.achievementText}>ACHIEVEMENT UNLOCKED</div>
                </Link>
            )}
        </div>
    )
}

export default FightPage