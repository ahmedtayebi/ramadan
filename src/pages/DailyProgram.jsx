import { useState, useEffect } from 'react';

const DEFAULT_TASKS = [
    { id: '1', title: 'قيام الليل', completed: false },
    { id: '2', title: 'صلاة الفجر', completed: false },
    { id: '3', title: 'قراءة القرآن', completed: false },
    { id: '4', title: 'أذكار الصباح', completed: false },
    { id: '5', title: 'صلاة الضحى', completed: false },
    { id: '6', title: 'صلاة التراويح', completed: false },
    { id: '7', title: 'أذكار المساء', completed: false },
    { id: '8', title: 'الاستغفار', completed: false },
];

const DAILY_QUOTES = [
    "كل يوم خطوة، وكل خطوة أثر",
    "ومن يتق الله يجعل له مخرجاً",
    "إن مع العسر يسراً",
    "وما تفعلوا من خير يعلمه الله",
    "فاذكروني أذكركم",
    "استعن بالله ولا تعجز"
];

const CACHE_KEY = 'ramadan_daily_program';

export default function DailyProgram() {
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem(CACHE_KEY);
        if (saved) {
            const { date, data } = JSON.parse(saved);
            // Reset completed status if it's a new day, but keep custom tasks
            if (date !== new Date().toDateString()) {
                return data.map(t => ({ ...t, completed: false }));
            }
            return data;
        }
        return DEFAULT_TASKS;
    });

    const [newTaskTitle, setNewTaskTitle] = useState('');

    // Quote of the day (stable per day)
    const todayIndex = new Date().getDate() % DAILY_QUOTES.length;
    const quote = DAILY_QUOTES[todayIndex];

    useEffect(() => {
        localStorage.setItem(CACHE_KEY, JSON.stringify({
            date: new Date().toDateString(),
            data: tasks
        }));
    }, [tasks]);

    const percentage = tasks.length === 0 ? 0 : Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100);

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const addTask = (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        const newTask = {
            id: Date.now().toString(),
            title: newTaskTitle.trim(),
            completed: false
        };
        setTasks([...tasks, newTask]);
        setNewTaskTitle('');
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    };

    return (
        <div className="pt-16 min-h-screen bg-bg flex flex-col items-center">
            <div className="flex-1 w-full max-w-md px-6 py-8 flex flex-col">

                <h1 className="text-2xl text-textPrimary font-bold mb-8">البرنامج اليومي</h1>

                {/* Progress Bar */}
                <div className="flex items-center gap-4 mb-8 w-full">
                    <div className="flex-1 h-2 bg-surface rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gold rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${percentage}%` }}
                        ></div>
                    </div>
                    <span className="text-gold font-latin font-bold num">{percentage}%</span>
                </div>

                {/* Add custom task */}
                <form onSubmit={addTask} className="flex gap-2 mb-8">
                    <input
                        type="text"
                        placeholder="إضافة مهمة جديدة..."
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        className="flex-1 bg-surface border border-border rounded-md px-4 py-3 text-textPrimary placeholder:text-textSecondary focus:outline-none focus:border-gold transition-colors"
                    />
                    <button
                        type="submit"
                        disabled={!newTaskTitle.trim()}
                        className="bg-surface border border-border text-gold px-6 rounded-md hover:border-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        إضافة
                    </button>
                </form>

                {/* Task List */}
                <div className="flex flex-col gap-3 flex-1 overflow-y-auto pb-8">
                    {tasks.map(task => (
                        <div
                            key={task.id}
                            className={`flex items-center gap-4 p-4 rounded-lg border transition-colors group
                ${task.completed ? 'bg-surface/50 border-border/50' : 'bg-surface border-border hover:border-textSecondary'}
              `}
                        >
                            <label className="flex items-center gap-4 flex-1 cursor-pointer">
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={task.completed}
                                    onChange={() => toggleTask(task.id)}
                                />
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors flex-shrink-0
                  ${task.completed ? 'bg-green-500/20 border-green-500 text-green-500 border' : 'border border-textSecondary'}
                `}>
                                    {task.completed && <span className="text-xs">✓</span>}
                                </div>
                                <span className={`text-lg transition-all
                  ${task.completed ? 'text-textSecondary line-through opacity-70' : 'text-textPrimary'}
                `}>
                                    {task.title}
                                </span>
                            </label>

                            {/* Only show delete on custom tasks or allow all? Let's allow all for flexibility */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    deleteTask(task.id);
                                }}
                                className="opacity-0 group-hover:opacity-100 text-textSecondary hover:text-red-500 transition-all p-2"
                                aria-label="Delete task"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                    {tasks.length === 0 && (
                        <p className="text-center text-textSecondary mt-8">لا توجد مهام حالياً</p>
                    )}
                </div>

                {/* Quote */}
                <div className="pt-6 mt-auto text-center border-t border-border">
                    <p className="text-textSecondary text-sm italic">"{quote}"</p>
                </div>

            </div>
        </div>
    )
}
