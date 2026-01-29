import { Bell, Search, Menu, Maximize } from 'lucide-react';

export function Navbar({ toggleSidebar }) {
    return (
        <header className="relative mb-[-40px] flex h-[210px] flex-col justify-between overflow-hidden bg-blue-400 p-6 text-white shadow-lg md:pl-80">

            {/* Top Bar: Search, Toggle, Profile */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={toggleSidebar}
                        className="rounded-lg bg-blue-500/30 p-2 text-white hover:bg-blue-500/50 md:hidden"
                    >
                        <Menu size={24} />
                    </button>

                    <div className="hidden items-center rounded-lg bg-blue-500/30 px-4 py-2 md:flex border border-blue-400/30">
                        <Search size={20} className="text-blue-100" />
                        <input
                            type="text"
                            placeholder="Buscar..."
                            className="ml-3 w-64 bg-transparent text-sm text-white placeholder:text-blue-200 outline-none"
                        />
                    </div>
                    <button className="hidden rounded-lg p-2 text-blue-100 hover:bg-blue-500/30 md:block">
                        <Maximize size={20} />
                    </button>
                </div>

                <div className="flex items-center gap-4">
                    <button className="relative rounded-full p-2 text-blue-100 transition-colors hover:bg-blue-500/30">
                        <Bell size={20} />
                        <span className="absolute top-1 right-1 h-3 w-3 rounded-full bg-red-500 border-2 border-blue-600"></span>
                    </button>
                    <div className="flex items-center gap-3 pl-4">
                        <div className="text-right hidden md:block">
                            <p className="text-sm font-semibold">Juan Pérez</p>
                            <p className="text-xs text-blue-200">Analista de Presupuesto</p>
                        </div>
                        {/* Avatar */}
                        <img
                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                            alt="User"
                            className="h-10 w-10 rounded-full border-2 border-white/50 bg-white/10 shadow-sm"
                        />
                    </div>
                </div>
            </div>

            {/* Header Content (Title & Breadcrumbs) */}
            <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight">Alcaldía de Achaguas</h1>
                <div className="mt-2 flex items-center gap-2 text-sm text-blue-100 opacity-80">
                    <span>Inicio</span>
                    <span>/</span>
                    <span>Dashboard</span>
                </div>
            </div>

            {/* Decorative Circles */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-[300px] w-[300px] rounded-full bg-white/10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-[200px] w-[200px] rounded-full bg-white/10 blur-3xl"></div>
        </header>
    );
}
