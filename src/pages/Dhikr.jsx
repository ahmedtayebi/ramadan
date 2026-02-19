import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ADHKAR_DATA = [
    { id: 1, text: "سبحان الله وبحمده", count_required: 100, category: "Morning" },
    { id: 2, text: "الحمد لله", count_required: 33, category: "Morning" },
    { id: 3, text: "الله أكبر", count_required: 33, category: "Morning" },
    { id: 4, text: "لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير", count_required: 10, category: "Morning" },
    { id: 5, text: "أستغفر الله وأتوب إليه", count_required: 100, category: "Morning" },
    { id: 6, text: "اللهم بك أصبحنا، وبك أمسينا، وبك نحيا، وبك نموت، وإليك النشور", count_required: 1, category: "Morning" },
    { id: 7, text: "بسم الله الذي لا يضر مع اسمه شيء في الأرض ولا في السماء وهو السميع العليم", count_required: 3, category: "Morning" },
    { id: 8, text: "رضيت بالله ربا، وبالإسلام دينا، وبمحمد صلى الله عليه وسلم نبيا", count_required: 3, category: "Morning" },
    { id: 9, text: "يا حي يا قيوم برحمتك أستغيث أصلح لي شأني كله ولا تكلني إلى نفسي طرفة عين", count_required: 1, category: "Morning" },
    { id: 10, text: "اللهم عافني في بدني، اللهم عافني في سمعي، اللهم عافني في بصري، لا إله إلا أنت", count_required: 3, category: "Morning" },
];

const CACHE_KEY = 'ramadan_dhikr_progress';

export default function Dhikr() {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Progress state: { [id]: count }
    const [progress, setProgress] = useState(() => {
        const saved = localStorage.getItem(CACHE_KEY);
        if (saved) {
            const { date, data } = JSON.parse(saved);
            if (date === new Date().toDateString()) return data;
        }
        return {};
    });

    useEffect(() => {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
            date: new Date().toDateString(),
            data: progress
        }));
    }, [progress]);

    const currentDhikr = ADHKAR_DATA[currentIndex];
    const currentCount = progress[currentDhikr.id] || 0;
    const isComplete = currentCount >= currentDhikr.count_required;

    const handleTap = () => {
        if (isComplete) return;
        setProgress(prev => ({
            ...prev,
            [currentDhikr.id]: (prev[currentDhikr.id] || 0) + 1
        }));
    };

    const handleNext = () => {
        if (currentIndex < ADHKAR_DATA.length - 1) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    return (
        <div className="pt-16 min-h-screen bg-bg flex flex-col items-center">
            <div className="flex-1 w-full max-w-md px-6 py-12 flex flex-col items-center">

                {/* Progress Header */}
                <div className="flex items-center gap-4 mb-12 text-textSecondary font-arabic">
                    <span>أذكار الصباح</span>
                    <span className="text-sm font-latin num">{currentIndex + 1}/{ADHKAR_DATA.length}</span>
                    <div className="flex gap-1">
                        {ADHKAR_DATA.map((d, i) => (
                            <div
                                key={d.id}
                                className={`w-2 h-2 rounded-full transition-colors
                  ${progress[d.id] >= d.count_required ? 'bg-gold' :
                                        i === currentIndex ? 'bg-textPrimary' : 'border border-textSecondary'}
                `}
                            />
                        ))}
                    </div>
                </div>

                {/* Card View */}
                <div className="relative w-full aspect-square flex flex-col items-center justify-center mb-12">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentDhikr.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 bg-surface border border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg"
                        >
                            <h2 className="text-2xl text-textPrimary leading-loose mb-6">
                                {currentDhikr.text}
                            </h2>
                            <div className="text-textSecondary text-sm border-t border-border pt-4 w-full">
                                <span className="num">{currentDhikr.count_required}</span> مرة
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Counter UI */}
                <div className="flex items-center gap-8 mb-12 w-full justify-center">
                    <div className="flex-1 h-px bg-border"></div>
                    <motion.div
                        key={currentCount}
                        initial={{ scale: 1.2, color: '#E6EDF3' }}
                        animate={{ scale: 1, color: '#C9A84C' }}
                        className="text-6xl text-gold font-bold num font-latin min-w-[3rem] text-center"
                    >
                        {currentCount}
                    </motion.div>
                    <div className="flex-1 h-px bg-border"></div>
                </div>

                {/* Actions */}
                <div className="flex flex-col items-center gap-6 w-full relative h-32">
                    <AnimatePresence>
                        {!isComplete && (
                            <motion.button
                                initial={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                onClick={handleTap}
                                className="absolute top-0 w-24 h-24 rounded-full border border-border bg-surface hover:bg-border transition-colors flex items-center justify-center text-textSecondary cursor-pointer touch-manipulation focus:outline-none focus:ring-2 focus:ring-gold"
                            >
                                اضغط
                            </motion.button>
                        )}

                        {isComplete && currentIndex < ADHKAR_DATA.length - 1 && (
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                onClick={handleNext}
                                className="absolute top-8 text-gold border border-gold px-8 py-3 rounded-md hover:bg-gold hover:text-bg transition-colors"
                            >
                                التالي ←
                            </motion.button>
                        )}

                        {isComplete && currentIndex === ADHKAR_DATA.length - 1 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute top-8 text-green-500 font-bold text-xl"
                            >
                                تمت الأذكار بنجاح ✓
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </div>
    )
}
