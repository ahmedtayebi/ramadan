import { useNavigate } from 'react-router-dom';

export default function Home() {
    const navigate = useNavigate();

    return (
        <div className="pt-16 min-h-screen bg-bg relative overflow-hidden flex flex-col items-center justify-center text-center">

            {/* Background Decorations (z-0) */}
            <div className="absolute inset-0 pointer-events-none z-0">

                {/* 1. THREE CRESCENT MOONS */}
                <svg viewBox="0 0 100 100" className="absolute top-8 left-1/2 -translate-x-1/2 w-[300px] h-[300px] text-gold fill-current opacity-[0.06] animate-[pulse_4s_ease-in-out_infinite]">
                    <path d="M50 10 A40 40 0 1 0 90 50 A30 30 0 1 1 50 10 Z" />
                </svg>
                <svg viewBox="0 0 100 100" className="absolute top-16 left-[10%] w-[140px] h-[140px] text-gold fill-current opacity-10 animate-[pulse_4s_ease-in-out_infinite]" style={{ animationDelay: '1s' }}>
                    <path d="M50 10 A40 40 0 1 0 90 50 A30 30 0 1 1 50 10 Z" />
                </svg>
                <svg viewBox="0 0 100 100" className="absolute top-32 right-[15%] w-[80px] h-[80px] text-gold fill-current opacity-[0.08] animate-[pulse_4s_ease-in-out_infinite]" style={{ animationDelay: '2s' }}>
                    <path d="M50 10 A40 40 0 1 0 90 50 A30 30 0 1 1 50 10 Z" />
                </svg>

                {/* 2. TWO LANTERNS */}
                <div className="absolute top-16 left-8 origin-top opacity-15 animate-[swing_3s_ease-in-out_infinite]">
                    <svg width="40" height="80" viewBox="0 0 60 120" className="text-gold fill-current">
                        <rect x="28" y="0" width="4" height="20" />
                        <polygon points="15,20 45,20 55,40 5,40" />
                        <rect x="10" y="40" width="40" height="40" />
                        <polygon points="5,80 55,80 40,100 20,100" />
                        <circle cx="30" cy="110" r="5" />
                    </svg>
                </div>
                <div className="absolute top-16 right-8 origin-top opacity-15 animate-[swing_3s_ease-in-out_infinite]" style={{ animationDelay: '1.5s' }}>
                    <svg width="40" height="80" viewBox="0 0 60 120" className="text-gold fill-current">
                        <rect x="28" y="0" width="4" height="20" />
                        <polygon points="15,20 45,20 55,40 5,40" />
                        <rect x="10" y="40" width="40" height="40" />
                        <polygon points="5,80 55,80 40,100 20,100" />
                        <circle cx="30" cy="110" r="5" />
                    </svg>
                </div>

                {/* 3. SCATTERED STARS (10 items) */}
                <div className="absolute w-[6px] h-[6px] rounded-full bg-gold opacity-15 top-[20%] left-[25%] shadow-[0_0_8px_rgba(201,168,76,0.5)]"></div>
                <div className="absolute w-[4px] h-[4px] rounded-full bg-gold opacity-20 top-[15%] right-[30%]"></div>
                <div className="absolute w-[7px] h-[7px] rounded-full bg-gold opacity-10 top-[40%] right-[10%] shadow-[0_0_8px_rgba(201,168,76,0.5)]"></div>
                <div className="absolute w-[3px] h-[3px] rounded-full bg-gold opacity-15 top-[45%] left-[10%]"></div>
                <div className="absolute w-[5px] h-[5px] rounded-full bg-gold opacity-15 top-[60%] left-[20%]"></div>
                <div className="absolute w-[6px] h-[6px] rounded-full bg-gold opacity-[0.12] top-[75%] right-[20%] shadow-[0_0_8px_rgba(201,168,76,0.5)]"></div>
                <div className="absolute w-[3px] h-[3px] rounded-full bg-gold opacity-20 top-[80%] left-[30%]"></div>
                <div className="absolute w-[5px] h-[5px] rounded-full bg-gold opacity-[0.18] top-[85%] right-[40%]"></div>
                <div className="absolute w-[4px] h-[4px] rounded-full bg-gold opacity-15 top-[35%] left-[45%]"></div>
                <div className="absolute w-[7px] h-[7px] rounded-full bg-gold opacity-10 top-[25%] right-[45%] shadow-[0_0_8px_rgba(201,168,76,0.5)]"></div>

                {/* 4. SUBTLE ARCH */}
                <svg viewBox="0 0 100 20" preserveAspectRatio="none" className="absolute bottom-0 w-full h-[25vh] text-gold fill-current opacity-[0.04]">
                    <path d="M 0 20 L 0 10 Q 25 0, 50 10 T 100 10 L 100 20 Z" />
                </svg>

            </div>

            {/* Main Content (z-10) */}
            <div className="relative z-10 flex flex-col items-center">
                <h1 className="text-4xl text-textPrimary mb-4 font-bold">رمضان كريم</h1>
                <p className="text-textSecondary mb-12">اجعل هذا الشهر يختلف</p>

                <div className="mb-12">
                    <p className="text-textSecondary text-sm mb-2">الصلاة القادمة: الفجر</p>
                    <p className="text-gold text-5xl font-bold num">04:32:15</p>
                </div>

                <button
                    onClick={() => navigate('/program')}
                    className="border border-gold text-gold px-8 py-3 rounded hover:bg-gold hover:text-bg transition-colors"
                >
                    ابدأ يومك ←
                </button>
            </div>
        </div>
    )
}
