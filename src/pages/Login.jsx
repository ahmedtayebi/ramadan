import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login for now
        navigate('/dashboard');
    };

    return (
        <div className="pt-16 min-h-screen bg-bg flex flex-col items-center justify-center">
            <div className="w-full max-w-sm px-6 py-12 flex flex-col">

                <div className="text-center mb-10">
                    <h1 className="text-3xl text-textPrimary font-bold mb-2">تسجيل الدخول</h1>
                    <p className="text-textSecondary text-sm">مرحباً بعودتك إلى منصة رمضان</p>
                </div>

                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <input
                        type="email"
                        placeholder="البريد الإلكتروني"
                        required
                        className="w-full bg-surface border border-border rounded-md px-4 py-3 text-textPrimary placeholder:text-textSecondary focus:outline-none focus:border-gold transition-colors text-left font-latin"
                        dir="ltr"
                    />
                    <input
                        type="password"
                        placeholder="كلمة المرور"
                        required
                        className="w-full bg-surface border border-border rounded-md px-4 py-3 text-textPrimary placeholder:text-textSecondary focus:outline-none focus:border-gold transition-colors text-left font-latin"
                        dir="ltr"
                    />

                    <button
                        type="submit"
                        className="w-full bg-gold text-bg font-bold py-3 rounded-md hover:opacity-90 transition-opacity mt-4"
                    >
                        دخول
                    </button>
                </form>

                <div className="mt-8 flex flex-col items-center gap-4 border-t border-border pt-8">
                    <Link to="/program" className="text-textSecondary hover:text-gold transition-colors text-sm">
                        متابعة كضيف
                    </Link>
                    <p className="text-textSecondary text-xs mt-4 opacity-50 font-latin">
                        Firebase سيُضاف لاحقاً
                    </p>
                </div>

            </div>
        </div>
    )
}
