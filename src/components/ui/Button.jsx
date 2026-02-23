import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility to merge tailwind classes safely
 */
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const variants = {
    solid: {
        primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-blue-200',
        success: 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-lg hover:shadow-emerald-200',
        danger: 'bg-red-600 text-white hover:bg-red-700 shadow-lg hover:shadow-red-200',
        info: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200',
        secondary: 'bg-gray-600 text-white hover:bg-gray-700 shadow-lg hover:shadow-gray-200',
    },
    outline: {
        primary: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50',
        success: 'border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50',
        danger: 'border-2 border-red-600 text-red-600 hover:bg-red-50',
        info: 'border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50',
        secondary: 'border-2 border-gray-600 text-gray-600 hover:bg-gray-50',
    },
    ghost: {
        primary: 'text-blue-600 hover:bg-blue-50',
        success: 'text-emerald-600 hover:bg-emerald-50',
        danger: 'text-red-600 hover:bg-red-50',
        info: 'text-indigo-600 hover:bg-indigo-50',
        secondary: 'text-gray-600 hover:bg-gray-100',
    }
};

const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-3',
};

const Button = React.forwardRef(({
    className,
    variant = 'solid',
    size = 'md',
    color = 'primary',
    icon: Icon,
    iconSize,
    children,
    ...props
}, ref) => {

    // Default icon size based on button size
    const defaultIconSize = size === 'sm' ? 14 : size === 'lg' ? 20 : 18;
    const finalIconSize = iconSize || defaultIconSize;

    return (
        <button
            ref={ref}
            className={cn(
                'inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:pointer-events-none active:scale-95',
                variants[variant][color] || variants[variant].primary,
                sizes[size],
                className
            )}
            {...props}
        >
            {Icon && <Icon size={finalIconSize} className="shrink-0" />}
            {children}
        </button>
    );
});

Button.displayName = 'Button';

export default Button;
