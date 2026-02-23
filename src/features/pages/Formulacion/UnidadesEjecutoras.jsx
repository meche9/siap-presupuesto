import React, { useState } from 'react';
import { Edit2, Power, Search, Filter, Plus } from 'lucide-react';
import Button from '../../../components/ui/Button';
import DataTable from '../../../components/ui/DataTable';
import Modal from '../../../components/ui/Modal';

const UnidadesEjecutoras = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mock Data based on requested schema
    const datos = [
        {
            uuid: '123e4567-e89b-12d3-a456-426614174000',
            unidad: '01',
            anio: 2026,
            desUnidad: 'Despacho del Alcalde',
            estatus: 'Activo',
            created_at: '2026-01-15 10:00:00'
        },
        // ... (rest of the mock data remains the same)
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

    const columns = [
        {
            header: 'Unidad',
            accessor: 'unidad',
            render: (item) => (
                <span className="font-mono text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                    {item.unidad}
                </span>
            )
        },
        {
            header: 'Año',
            accessor: 'anio',
            className: 'text-gray-600'
        },
        {
            header: 'Descripción',
            accessor: 'desUnidad',
            className: 'font-medium text-gray-900'
        },
        {
            header: 'Estatus',
            accessor: 'estatus',
            render: (item) => (
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${item.estatus === 'Activo'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                    : 'bg-red-50 text-red-700 border-red-100'
                    }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${item.estatus === 'Activo' ? 'bg-emerald-500' : 'bg-red-500'}`} />
                    {item.estatus}
                </span>
            )
        },
        {
            header: 'Acciones',
            align: 'right',
            render: (item) => (
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={Edit2}
                        title="Editar"
                        onClick={() => console.log('Edit', item.uuid)}
                    />
                    <Button
                        variant="ghost"
                        size="sm"
                        color={item.estatus === 'Activo' ? 'danger' : 'success'}
                        icon={Power}
                        title={item.estatus === 'Activo' ? 'Desactivar' : 'Activar'}
                        onClick={() => console.log('Toggle Status', item.uuid)}
                    />
                </div>
            )
        }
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
                <Button
                    icon={Plus}
                    size="md"
                    onClick={() => setIsModalOpen(true)}
                >
                    Nueva Unidad
                </Button>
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
                        <Button
                            variant="ghost"
                            color="secondary"
                            size="sm"
                            icon={Filter}
                            onClick={() => console.log('Filter')}
                        />
                    </div>
                </div>

                {/* Table */}
                <DataTable columns={columns} data={datos} />

                {/* Footer / Pagination Placeholder */}
                <div className="p-4 border-t border-gray-100 bg-gray-50/30 flex justify-between items-center text-xs text-gray-500">
                    <span>Mostrando {datos.length} unidades</span>
                    <div className="flex gap-1">
                        <Button variant="outline" size="sm" color="secondary" disabled>Anterior</Button>
                        <Button variant="outline" size="sm" color="secondary" disabled>Siguiente</Button>
                    </div>
                </div>
            </div>

            {/* Modal para Nueva Unidad */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Nueva Unidad Ejecutora"
                size="md"
                closeOnOverlayClick={true}
                footer={
                    <div className="flex justify-end gap-3">
                        <Button
                            variant="ghost"
                            color="secondary"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Cancelar
                        </Button>
                        <Button
                            color="primary"
                            onClick={() => setIsModalOpen(false)}
                        >
                            Guardar Unidad
                        </Button>
                    </div>
                }
            >
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-sm font-semibold text-gray-700">Código de Unidad</label>
                            <input
                                type="text"
                                placeholder="Ej: 05"
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-semibold text-gray-700">Año Fiscal</label>
                            <input
                                type="number"
                                defaultValue={new Date().getFullYear()}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700">Descripción o Nombre</label>
                        <input
                            type="text"
                            placeholder="Ej: Dirección de Servicios Públicos"
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-sm font-semibold text-gray-700">Estatus Inicial</label>
                        <select className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white">
                            <option value="Activo">Activo</option>
                            <option value="Inactivo">Inactivo</option>
                        </select>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default UnidadesEjecutoras;
