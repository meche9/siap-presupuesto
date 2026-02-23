import React, { useEffect, useCallback } from 'react';
import { X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Button from './Button';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    '2xl': 'max-w-6xl',
    full: 'max-w-[95vw] h-[95vh]',
};

/**
 * Reusable Modal Component
 * 
 * @param {boolean} isOpen - Whether the modal is visible
 * @param {function} onClose - Function to call when closing the modal
 * @param {string} title - Modal title
 * @param {string} size - Modal size (sm, md, lg, xl, 2xl, full)
 * @param {boolean} closeOnOverlayClick - Whether clicking the backdrop closes the modal
 * @param {React.ReactNode} children - Modal content
 * @param {React.ReactNode} footer - Optional footer content
 */
const Modal = ({
    isOpen,
    onClose,
    title,
    size = 'md',
    closeOnOverlayClick = true,
    children,
    footer,
    className,
}) => {
    // Handle ESC key to close
    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') onClose();
    }, [onClose]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, handleKeyDown]);

    if (!isOpen) return null;

    const handleOverlayClick = (e) => {
        if (closeOnOverlayClick && e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200"
            onClick={handleOverlayClick}
        >
            <div
                className={cn(
                    "bg-white rounded-2xl shadow-2xl w-full flex flex-col animate-in zoom-in-95 slide-in-from-bottom-4 duration-300",
                    sizes[size] || sizes.md,
                    className
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h3 className="text-xl font-bold text-gray-800">
                        {title}
                    </h3>
                    <Button
                        variant="ghost"
                        color="secondary"
                        size="sm"
                        icon={X}
                        onClick={onClose}
                        className="rounded-full p-1"
                    />
                </div>

                {/* Content */}
                <div className="flex-1 px-6 py-6 overflow-y-auto">
                    {children}
                </div>

                {/* Footer */}
                {footer && (
                    <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Modal;
