import { Link, useLocation } from 'react-router-dom'

const links = [
    { to: '/', label: 'الرئيسية' },
    { to: '/prayer', label: 'الصلاة' },
    { to: '/dhikr', label: 'الأذكار' },
    { to: '/program', label: 'برنامجي' },
    { to: '/dashboard', label: 'لوحتي' },
]

export default function Navbar() {
    const { pathname } = useLocation()

    return (
        <nav className="fixed top-0 w-full z-50 
      bg-bg/90 backdrop-blur border-b border-border h-16
      flex items-center px-6 justify-between">

            <span className="text-gold font-arabic text-lg">
                رمضان ١٤٤٧
            </span>

            <div className="flex gap-6">
                {links.map(link => (
                    <Link
                        key={link.to}
                        to={link.to}
                        className={`text-sm transition-colors duration-200
              ${pathname === link.to
                                ? 'text-gold'
                                : 'text-textSecondary hover:text-textPrimary'
                            }`}
                    >
                        {link.label}
                    </Link>
                ))}
            </div>

            <Link to="/login"
                className="text-sm text-textSecondary hover:text-gold 
        transition-colors">
                دخول
            </Link>
        </nav>
    )
}
