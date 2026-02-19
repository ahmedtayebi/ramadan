import { useState, useEffect } from 'react';

// Reusable SVG Faith Tree component
const FaithTree = ({ percentage }) => {
    // Tree logic: 
    // 0-25%: trunk
    // 25-50%: trunk + 2 branches
    // 50-75%: branches + few leaves
    // 75-100%: full tree + many leaves

    const showTrunk = percentage >= 0;
    const showBranches = percentage > 25;
    const showFewLeaves = percentage > 50;
    const showManyLeaves = percentage > 75;

    return (
        <div className="w-full flex justify-center items-center my-8 h-48 relative">
            <svg viewBox="0 0 200 200" className="w-48 h-48">

                {/* Trunk */}
                {showTrunk && (
                    <path
                        d="M 90 200 Q 100 150 100 100 Q 100 150 110 200 Z"
                        fill="#5C3D1E"
                        className="animate-[opacity_1s_ease-in]"
                    />
                )}

                {/* Branches */}
                {showBranches && (
                    <>
                        <path d="M 100 140 Q 80 120 60 100" stroke="#5C3D1E" strokeWidth="6" fill="none" strokeLinecap="round" className="animate-[opacity_1s_ease-in]" />
                        <path d="M 100 120 Q 120 100 140 80" stroke="#5C3D1E" strokeWidth="5" fill="none" strokeLinecap="round" className="animate-[opacity_1s_ease-in]" />
                        <path d="M 100 100 Q 90 70 80 50" stroke="#5C3D1E" strokeWidth="4" fill="none" strokeLinecap="round" className="animate-[opacity_1s_ease-in]" />
                    </>
                )}

                {/* Leaves (Few) */}
                {showFewLeaves && (
                    <g fill="#2D5A27" className="animate-[opacity_1s_ease-in]">
                        <circle cx="60" cy="100" r="15" />
                        <circle cx="50" cy="90" r="12" />

                        <circle cx="140" cy="80" r="15" />
                        <circle cx="150" cy="70" r="12" />

                        <circle cx="80" cy="50" r="18" />
                        <circle cx="100" cy="50" r="15" />
                    </g>
                )}

                {/* Leaves (Many) */}
                {showManyLeaves && (
                    <g fill="#3A7D33" className="animate-[opacity_1s_ease-in]">
                        <circle cx="55" cy="80" r="20" />
                        <circle cx="70" cy="110" r="18" />
                        <circle cx="40" cy="105" r="15" />

                        <circle cx="130" cy="65" r="20" />
                        <circle cx="155" cy="85" r="18" />

                        <circle cx="90" cy="40" r="22" />
                        <circle cx="115" cy="45" r="16" />
                        <circle cx="75" cy="65" r="18" />
                        <circle cx="120" cy="70" r="18" />

                        {/* Top crown */}
                        <circle cx="100" cy="30" r="25" />
                    </g>
                )}
            </svg>
        </div>
    )
};


export default function Dashboard() {
    const [stats, setStats] = useState({
        streak: 0,
        prayersDoneMonth: 0,
        dhikrSessions: 0,
        monthlyPercentage: 0
    });

    useEffect(() => {
        // Aggregation logic mimicking backend from local storage points
        // 1. Program Completion (Streak & Monthly %)
        let dailyProgramProgress = localStorage.getItem('ramadan_daily_program');
        let streakCount = 0;
        let monthlyRatio = 0;

        if (dailyProgramProgress) {
            try {
                const { date, data } = JSON.parse(dailyProgramProgress);
                const done = data.filter(t => t.completed).length;
                const total = data.length;
                const todayPercent = total === 0 ? 0 : Math.round((done / total) * 100);

                // Artificial streak calculated from today's percent for demo purposes, 
                // since we don't store 30 days of historical data easily
                if (todayPercent > 50) streakCount = 1;
                monthlyRatio = todayPercent; // Simplified representation
            } catch (e) { }
        }

        // 2. Prayers
        let prayersDone = localStorage.getItem('completed_prayers_today');
        let prayerCount = 0;
        if (prayersDone) {
            try {
                const { data } = JSON.parse(prayersDone);
                prayerCount = data.length;
            } catch (e) { }
        }

        // 3. Dhikr
        let dhikrProgress = localStorage.getItem('ramadan_dhikr_progress');
        let dhikrDoneCount = 0;
        if (dhikrProgress) {
            try {
                const { data } = JSON.parse(dhikrProgress);
                // Count how many adhkar hit their requirement (hardcoded typical req 30-100)
                dhikrDoneCount = Object.keys(data).length; // simple approximation
            } catch (e) { }
        }

        // Simulate history if data is sparse to make UI look good
        setStats({
            streak: streakCount > 0 ? streakCount : 0,
            prayersDoneMonth: prayerCount, // Assuming it's just today for now
            dhikrSessions: dhikrDoneCount,
            monthlyPercentage: monthlyRatio || 0
        });

    }, []);

    return (
        <div className="pt-16 min-h-screen bg-bg flex flex-col items-center">
            <div className="flex-1 w-full max-w-2xl px-6 py-8 flex flex-col font-arabic">

                {/* Header Streak */}
                <div className="text-center mb-8 border-b border-border pb-4">
                    <h2 className="text-textSecondary text-sm tracking-widest mb-2">
                        سلسلة <span className="text-gold font-latin font-bold num text-lg mx-1">{stats.streak}</span> أيام <span className="text-orange-500 text-lg">🔥</span>
                    </h2>
                </div>

                {/* Tree Component */}
                <FaithTree percentage={stats.monthlyPercentage} />

                {/* Monthly Progress Bar */}
                <div className="w-full border-t border-border mt-4 pt-8">
                    <div className="flex items-center justify-between mb-4">
                        <span className="text-textPrimary text-lg">إنجاز الشهر</span>
                        <span className="text-gold font-latin font-bold num">{stats.monthlyPercentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-surface rounded-full overflow-hidden mb-8">
                        <div
                            className="h-full bg-gold rounded-full transition-all duration-1000"
                            style={{ width: `${stats.monthlyPercentage}%` }}
                        ></div>
                    </div>
                </div>

                {/* Stats List */}
                <div className="w-full border-t border-border pt-8 flex flex-col gap-6">
                    <div className="flex items-center justify-between text-textPrimary">
                        <span>الصلوات المكتملة (هذا الشهر)</span>
                        <span className="font-latin text-textSecondary num">
                            <span className="text-textPrimary font-bold">{stats.prayersDoneMonth}</span> / 150
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-textPrimary">
                        <span>جلسات الأذكار</span>
                        <span className="font-latin text-textSecondary num">
                            <span className="text-textPrimary font-bold">{stats.dhikrSessions}</span> / 30
                        </span>
                    </div>
                    <div className="flex items-center justify-between text-textPrimary">
                        <span>أيام البرنامج (إتمام {'>'} 50%)</span>
                        <span className="font-latin text-textSecondary num">
                            <span className="text-textPrimary font-bold">{stats.streak}</span> / 30
                        </span>
                    </div>
                </div>

            </div>
        </div>
    )
}
