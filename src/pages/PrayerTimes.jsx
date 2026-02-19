import { useState, useEffect } from 'react';
import { usePrayerTimes } from '../hooks/usePrayerTimes';

function getLiveCountdown(targetTimeStr) {
    if (!targetTimeStr) return '--:--:--';
    const now = new Date();
    const [hours, mins] = targetTimeStr.split(':').map(Number);
    const target = new Date();
    target.setHours(hours, mins, 0, 0);

    if (target < now) {
        // If target has passed, add 24h for next day's prayer
        target.setDate(target.getDate() + 1);
    }

    const diffMs = target.getTime() - now.getTime();
    const h = Math.floor(diffMs / (1000 * 60 * 60)).toString().padStart(2, '0');
    const m = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
    const s = Math.floor((diffMs % (1000 * 60)) / 1000).toString().padStart(2, '0');

    return `${h}:${m}:${s}`;
}

export default function PrayerTimes() {
    const { prayers, loading } = usePrayerTimes();
    const [now, setNow] = useState(new Date());

    // Completed prayers state
    const [completed, setCompleted] = useState(() => {
        const saved = localStorage.getItem('completed_prayers_today');
        if (saved) {
            const { date, data } = JSON.parse(saved);
            if (date === new Date().toDateString()) return data;
        }
        return [];
    });

    // Tick clock every second
    useEffect(() => {
        const d = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(d);
    }, []);

    // Save completion state whenever it changes
    useEffect(() => {
        localStorage.setItem('completed_prayers_today', JSON.stringify({
            date: new Date().toDateString(),
            data: completed
        }));
    }, [completed]);

    const toggleComplete = (prayerId) => {
        setCompleted(prev =>
            prev.includes(prayerId) ? prev.filter(id => id !== prayerId) : [...prev, prayerId]
        )
    };

    const currentMins = now.getHours() * 60 + now.getMinutes();

    const PRAYER_ORDER = [
        { id: 'Fajr', name: 'الفجر' },
        { id: 'Dhuhr', name: 'الظهر' },
        { id: 'Asr', name: 'العصر' },
        { id: 'Maghrib', name: 'المغرب' },
        { id: 'Isha', name: 'العشاء' }
    ];

    // Find next prayer logic
    let nextPrayer = null;
    if (prayers) {
        for (let p of PRAYER_ORDER) {
            const [h, m] = prayers[p.id].split(':').map(Number);
            if (h * 60 + m > currentMins) {
                nextPrayer = p;
                break;
            }
        }
        // If all passed today, next is Fajr tomorrow
        if (!nextPrayer) nextPrayer = PRAYER_ORDER[0];
    }

    const countdownStr = (nextPrayer && prayers) ? getLiveCountdown(prayers[nextPrayer.id]) : '--:--:--';

    return (
        <div className="pt-16 min-h-screen bg-bg flex flex-col items-center">
            <div className="flex-1 w-full max-w-md px-6 py-12 flex flex-col items-center">

                {/* Next Prayer Display */}
                <p className="text-textSecondary text-sm mb-2">
                    الصلاة القادمة: {loading ? '...' : nextPrayer?.name}
                </p>
                <p className="text-gold text-5xl font-bold num font-latin mb-12">
                    {countdownStr}
                </p>

                {/* Prayer Table */}
                <div className="w-full border-t border-border flex flex-col pt-4">
                    {loading ? (
                        <p className="text-textSecondary text-center py-4">جاري التحميل...</p>
                    ) : (
                        PRAYER_ORDER.map(p => {
                            const timeStr = prayers[p.id];
                            const isDone = completed.includes(p.id);
                            const isNext = nextPrayer?.id === p.id;
                            const [h, m] = timeStr.split(':').map(Number);
                            const isPast = (h * 60 + m) <= currentMins;

                            let statusDot = <span className="text-textSecondary opacity-30">—</span>;
                            if (isDone) statusDot = <span className="text-green-500">✓</span>;
                            else if (isNext) statusDot = <span className="w-2 h-2 rounded-full bg-gold inline-block mx-1"></span>;

                            return (
                                <div
                                    key={p.id}
                                    className={`flex items-center justify-between py-4 border-b border-border/50
                    ${isNext ? 'bg-goldMuted px-4 -mx-4 rounded-lg border-b-0' : ''}
                    ${isPast && !isDone ? 'opacity-70' : ''}
                  `}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-6 flex justify-center">{statusDot}</div>
                                        <span className={`text-lg ${isDone ? 'line-through text-textSecondary' : 'text-textPrimary'}`}>
                                            {p.name}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-4 font-latin">
                                        <span className={`num ${isNext ? 'text-gold font-bold' : 'text-textSecondary'}`}>
                                            {timeStr}
                                        </span>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>

                {/* Current Prayer Action */}
                {nextPrayer && (
                    <button
                        onClick={() => toggleComplete(PRAYER_ORDER[(PRAYER_ORDER.findIndex(o => o.id === nextPrayer.id) - 1 + 5) % 5].id)}
                        className="mt-12 text-green-500 border border-green-500/30 bg-green-500/10 px-8 py-3 rounded-md hover:bg-green-500/20 transition-colors"
                    >
                        <span>✓</span> تم أداء الصلاة
                    </button>
                )}

            </div>
        </div>
    )
}
