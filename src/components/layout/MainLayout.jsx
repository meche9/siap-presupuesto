import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { Outlet } from 'react-router-dom';
import { clsx } from 'clsx';

export function MainLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50 text-gray-900 font-sans">
            <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

            <main className={clsx(
                "flex-1 flex flex-col overflow-hidden bg-[#F4F7FE] transition-all duration-300"
            )}>
                <div className="flex-1 overflow-y-auto">
                    <Navbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
                    <div className="animate-fade-in-up px-4 md:px-8 md:pl-80 pb-8">
                        <Outlet />
                    </div>
                </div>
            </main>

            {/* Overlay for mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}
        </div>
    );
}
