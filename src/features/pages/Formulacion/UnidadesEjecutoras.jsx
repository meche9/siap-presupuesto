import React from 'react';
import { Edit2, Power, Search, Filter, Plus } from 'lucide-react';

const UnidadesEjecutoras = () => {
    // Mock Data based on requested schema
    const mockData = [
        {
            uuid: '123e4567-e89b-12d3-a456-426614174000',
            unidad: '01',
            anio: 2026,
            desUnidad: 'Despacho del Alcalde',
            estatus: 'Activo',
            created_at: '2026-01-15 10:00:00'
        },
        {
            uuid: '223e4567-e89b-12d3-a456-426614174001',
            unidad: '02',
            anio: 2026,
            desUnidad: 'Dirección de Hacienda Municipal',
            estatus: 'Activo',
            created_at: '2026-01-15 10:30:00'
        },
        {
            uuid: '323e4567-e89b-12d3-a456-426614174002',
            unidad: '03',
            anio: 2026,
            desUnidad: 'Dirección de Infraestructura y Obras',
            estatus: 'Inactivo',
            created_at: '2026-01-14 09:15:00'
        },
        {
            uuid: '423e4567-e89b-12d3-a456-426614174003',
            unidad: '04',
            anio: 2026,
            desUnidad: 'Sindicatura Municipal',
            estatus: 'Activo',
            created_at: '2026-01-10 14:20:00'
        },
        {
            uuid: '123e4567-e89b-12d3-a456-426614174000',
            unidad: '05',
            anio: 2026,
            desUnidad: 'Despacho del Alcalde',
            estatus: 'Activo',
            created_at: '2026-01-15 10:00:00'
        },
        {
            uuid: '223e4567-e89b-12d3-a456-426614174001',
            unidad: '06',
            anio: 2026,
            desUnidad: 'Dirección de Hacienda Municipal',
            estatus: 'Activo',
            created_at: '2026-01-15 10:30:00'
        },
        {
            uuid: '323e4567-e89b-12d3-a456-426614174002',
            unidad: '07',
            anio: 2026,
            desUnidad: 'Dirección de Infraestructura y Obras',
            estatus: 'Inactivo',
            created_at: '2026-01-14 09:15:00'
        },
        {
            uuid: '423e4567-e89b-12d3-a456-426614174003',
            unidad: '08',
            anio: 2026,
            desUnidad: 'Sindicatura Municipal',
            estatus: 'Activo',
            created_at: '2026-01-10 14:20:00'
        },
        {
            uuid: '123e4567-e89b-12d3-a456-426614174000',
            unidad: '09',
            anio: 2026,
            desUnidad: 'Despacho del Alcalde',
            estatus: 'Activo',
            created_at: '2026-01-15 10:00:00'
        },
        {
            uuid: '223e4567-e89b-12d3-a456-426614174001',
            unidad: '10',
            anio: 2026,
            desUnidad: 'Dirección de Hacienda Municipal',
            estatus: 'Activo',
            created_at: '2026-01-15 10:30:00'
        },
        {
            uuid: '323e4567-e89b-12d3-a456-426614174002',
            unidad: '11',
            anio: 2026,
            desUnidad: 'Dirección de Infraestructura y Obras',
            estatus: 'Inactivo',
            created_at: '2026-01-14 09:15:00'
        },
        {
            uuid: '423e4567-e89b-12d3-a456-426614174003',
            unidad: '12',
            anio: 2026,
            desUnidad: 'Sindicatura Municipal',
            estatus: 'Activo',
            created_at: '2026-01-10 14:20:00'
        },
        {
            uuid: '123e4567-e89b-12d3-a456-426614174000',
            unidad: '13',
            anio: 2026,
            desUnidad: 'Despacho del Alcalde',
            estatus: 'Activo',
            created_at: '2026-01-15 10:00:00'
        },
        {
            uuid: '223e4567-e89b-12d3-a456-426614174001',
            unidad: '14',
            anio: 2026,
            desUnidad: 'Dirección de Hacienda Municipal',
            estatus: 'Activo',
            created_at: '2026-01-15 10:30:00'
        },
        {
            uuid: '323e4567-e89b-12d3-a456-426614174002',
            unidad: '15',
            anio: 2026,
            desUnidad: 'Dirección de Infraestructura y Obras',
            estatus: 'Inactivo',
            created_at: '2026-01-14 09:15:00'
        },
        {
            uuid: '423e4567-e89b-12d3-a456-426614174003',
            unidad: '16',
            anio: 2026,
            desUnidad: 'Sindicatura Municipal',
            estatus: 'Activo',
            created_at: '2026-01-10 14:20:00'
        },
    ];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                        Unidades Ejecutoras
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Administración y control de las unidades administrativas del presupuesto {new Date().getFullYear()}.
                    </p>
                </div>
                <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-lg hover:shadow-blue-200">
                    <Plus size={18} />
                    Nueva Unidad
                </button>
            </div>

            {/* Main Content Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                {/* Table Toolbar */}
                <div className="p-5 bg-gray-50/50 border-b border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Buscar unidad..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                            <Filter size={18} />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Unidad</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Año</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Descripción</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Estatus</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {mockData.map((item) => (
                                <tr key={item.uuid} className="hover:bg-blue-50/30 transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="font-mono text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                                            {item.unidad}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                        {item.anio}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                        {item.desUnidad}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${item.estatus === 'Activo'
                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                            : 'bg-red-50 text-red-700 border-red-100'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${item.estatus === 'Activo' ? 'bg-emerald-500' : 'bg-red-500'
                                                }`}></span>
                                            {item.estatus}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors tooltip" title="Editar">
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                className={`p-2 rounded-lg transition-colors ${item.estatus === 'Activo'
                                                    ? 'text-red-500 hover:bg-red-50'
                                                    : 'text-emerald-500 hover:bg-emerald-50'
                                                    }`}
                                                title={item.estatus === 'Activo' ? 'Desactivar' : 'Activar'}
                                            >
                                                <Power size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Footer / Pagination Placeholder */}
                <div className="p-4 border-t border-gray-100 bg-gray-50/30 flex justify-between items-center text-xs text-gray-500">
                    <span>Mostrando {mockData.length} unidades</span>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50" disabled>Anterior</button>
                        <button className="px-3 py-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50" disabled>Siguiente</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UnidadesEjecutoras;