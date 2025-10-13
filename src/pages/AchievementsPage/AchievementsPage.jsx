import styles from "./AchievementsPage.module.css"
import Achievement from "../../components/Achievement/Achievement"
import { Link } from "react-router-dom"
import Icons from "../../components/Icons"
import { useState } from "react"
import AchievementInfoCard from "../../components/Achievement/AchievementInfoCard"

function AchievementsPage() {
const [selected, setSelected] = useState(null);
console.log(selected);

const achievements = [
    { id: 1, title: "First Steps", desc: "Complete your first task.", completed: true },
    { id: 2, title: "Consistency", desc: "Work 3 days in a row.", completed: true },
    { id: 3, title: "Focus Master", desc: "Finish 10 pomodoros.", completed: false },
    { id: 4, title: "Early Bird", desc: "Log in before 8am.", completed: false },
    { id: 5, title: "Night Owl", desc: "Work after 10pm.", completed: false },
    { id: 6, title: "Weekly Warrior", desc: "Complete all weekly goals.", completed: false },
    { id: 7, title: "Task Slayer", desc: "Finish 50 tasks total.", completed: false },
    { id: 8, title: "Momentum", desc: "Work for 7 consecutive days.", completed: false },
    { id: 9, title: "Halfway There", desc: "Reach level 5.", completed: true },
    { id: 10, title: "Perfectionist", desc: "Earn 100% completion in a week.", completed: false },
    { id: 11, title: "Speed Runner", desc: "Complete 5 tasks in one hour.", completed: false },
    { id: 12, title: "Zen Mode", desc: "Focus for 2 hours without distraction.", completed: false },
    { id: 13, title: "Collector", desc: "Unlock 10 achievements.", completed: false },
    { id: 14, title: "Dedicated", desc: "Work for 30 consecutive days.", completed: false },
    { id: 15, title: "Deep Focus", desc: "Finish a 60-minute session.", completed: false },
    { id: 16, title: "Workaholic", desc: "Work over 8 hours in one day.", completed: true },
    { id: 17, title: "No Distractions", desc: "Stay on task for 3 hours.", completed: false },
    { id: 18, title: "Liftoff", desc: "Complete 3 tasks before noon.", completed: false },
    { id: 19, title: "Comeback", desc: "Return after a 3-day break.", completed: true },
    { id: 20, title: "Efficiency Expert", desc: "Reduce average task time by 20%.", completed: false },
    { id: 21, title: "Weekend Warrior", desc: "Work during the weekend.", completed: true },
    { id: 22, title: "Long Haul", desc: "Accumulate 20 total hours of focus.", completed: false },
    { id: 23, title: "Streak Keeper", desc: "Maintain a 14-day streak.", completed: false },
    { id: 24, title: "Legend", desc: "Unlock all achievements.", completed: false }
]

    return (
        <div>
            <div className={styles.homeButton}><Link to="/">{Icons.home}</Link></div>
            <div className={styles.achievementsGrid}>
                {achievements.map(achievement => (
                    <Achievement
                        key = {achievement.id}
                        completed = {achievement.completed}
                        onClick={() => setSelected(achievement)}
                    />
                ))}
            </div>
            {selected && (
                <AchievementInfoCard
                    title = {selected.title}
                    desc = {selected.desc}
                    completed = {selected.completed}
                    onClose={() => setSelected(null)}
                />
            )}
        </div>
    )
}

export default AchievementsPage