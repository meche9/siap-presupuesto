import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const colorMap = {
    red: '#df0d0dff',
    blue: '#3b82f6',
    purple: '#a855f7',
    emerald: '#10b981',
    green: '#10b981'
};

const NavCard = ({
    title,
    description,
    isActive,
    onClick,
    color = 'blue',
    className,
    ...props
}) => {
    const borderColor = colorMap[color] || color;

    return (
        <div
            onClick={onClick}
            className={cn(
                'rounded-xl p-6 shadow-sm cursor-pointer transition-all duration-200 border-l-4 border-transparent',
                isActive
                    ? 'bg-blue-50 ring-2 ring-blue-100 shadow-md translate-x-2'
                    : 'bg-white hover:shadow-md hover:translate-x-1',
                className
            )}
            style={{ borderLeftColor: borderColor }}
            {...props}
        >
            <h3 className={cn(
                'text-lg font-bold mb-2 transition-colors',
                isActive ? 'text-gray-900' : 'text-gray-700'
            )}>
                {title}
            </h3>
            <p className="text-gray-500 text-sm">{description}</p>
        </div>
    );
};

export default NavCard;
