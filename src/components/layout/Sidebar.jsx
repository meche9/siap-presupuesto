import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Wallet, FileText, PieChart, Settings, Users, Menu } from 'lucide-react';
import { clsx } from 'clsx';

const menuItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/Formulacion', label: 'Formulación', icon: Wallet }, // Budget
    { path: '/Planificacion', label: 'Planificación', icon: FileText },
    { path: '/Ejecucion', label: 'Ejecución', icon: PieChart },
    { path: '/usuarios', label: 'Usuarios', icon: Users },
    { path: '/configuracion', label: 'Configuración', icon: Settings },
];

export function Sidebar({ isOpen, toggleSidebar }) {
    const location = useLocation();

    return (
        <aside
            className={clsx(
                "fixed top-4 left-4 z-[100] h-[calc(100vh-2rem)] w-72 rounded-2xl bg-[#1A233A] text-white shadow-2xl transition-transform duration-300 md:translate-x-0",
                !isOpen && "-translate-x-[calc(100%+1rem)]"
            )}
        >
            {/* Header */}
            <div className="flex h-20 items-center justify-center border-b border-white/10 px-6">
                <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-xl shadow-lg shadow-blue-500/30">
                        S
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">SIAP <span className="text-blue-400">Integral</span></h1>
                </div>
            </div>

            {/* Navigation */}
            <nav className="mt-8 px-4 space-y-2">
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={clsx(
                                "group flex flex-col items-center justify-center rounded-xl py-6 px-4 transition-all duration-200 hover:bg-white/5",
                                isActive ? "bg-blue-600 shadow-lg shadow-blue-900/50 text-white" : "text-gray-400 hover:text-white"
                            )}
                        >
                            <Icon className={clsx("h-10 w-10 mb-2 transition-transform group-hover:scale-110", isActive && "scale-110")} />
                            <span className="text-sm font-medium tracking-wide">{item.label}</span>
                        </Link>
                    );
                })}
            </nav>

            {/* User Mini Profile (Bottom) */}
            <div className="absolute bottom-0 left-0 w-full border-t border-white/10 p-4">
                <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500"></div>
                    <div>
                        <p className="text-sm font-medium">Administrador</p>
                        <p className="text-xs text-gray-400">admin@siap.com</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
