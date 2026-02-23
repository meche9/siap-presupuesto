import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

/**
 * A reusable DataTable component
 * 
 * @param {Array} columns - Column definitions: { header: string, accessor: string, render: func, align: 'left'|'center'|'right', className: string }
 * @param {Array} data - Array of objects to display
 * @param {Function} keyExtractor - Function to get the key for each row
 * @param {String} className - Custom classes for the table
 */
const DataTable = ({
    columns,
    data,
    keyExtractor = (item) => item.uuid || item.id,
    className,
    ...props
}) => {
    return (
        <div className={cn("overflow-x-auto", className)}>
            <table className="w-full" {...props}>
                <thead className="bg-gray-50/50">
                    <tr>
                        {columns.map((col, index) => (
                            <th
                                key={index}
                                className={cn(
                                    "px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider",
                                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left',
                                    col.headerClassName
                                )}
                            >
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.length > 0 ? (
                        data.map((row) => (
                            <tr
                                key={keyExtractor(row)}
                                className="hover:bg-blue-50/30 transition-colors group"
                            >
                                {columns.map((col, colIndex) => (
                                    <td
                                        key={colIndex}
                                        className={cn(
                                            "px-6 py-4 whitespace-nowrap text-sm",
                                            col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left',
                                            col.className
                                        )}
                                    >
                                        {col.render ? col.render(row) : row[col.accessor]}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-6 py-10 text-center text-gray-500 italic"
                            >
                                No hay datos disponibles
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;
