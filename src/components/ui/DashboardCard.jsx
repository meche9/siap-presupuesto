import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function DashboardCard({ title, value, icon: Icon, trend, trendValue, colorClass, className }) {
    return (
        <div className={twMerge(clsx("relative overflow-hidden rounded-xl p-6 text-white shadow-lg transition-transform hover:scale-105", colorClass, className))}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="mb-1 text-sm font-medium opacity-80">{title}</p>
                    <h3 className="text-3xl font-bold">{value}</h3>
                </div>
                <div className="rounded-lg bg-white/20 p-3 backdrop-blur-sm">
                    {Icon && <Icon className="h-8 w-8 text-white" />}
                </div>
            </div>

            {(trend || trendValue) && (
                <div className="mt-4 flex items-center text-sm">
                    <span className="font-medium">
                        {trendValue}
                    </span>
                    <span className="ml-2 opacity-70">
                        {trend}
                    </span>
                </div>
            )}

            {/* Decorative circles for "bright" aesthetic */}
            <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-white/10 blur-2xl"></div>
            <div className="absolute top-0 right-1/2 h-16 w-16 -translate-y-1/2 translate-x-1/2 rounded-full bg-white/10 blur-xl"></div>
        </div>
    );
}
