import { useState } from 'react';
import UnidadesEjecutoras from './UnidadesEjecutoras';

// Sub-components placeholder
// UnidadesEjecutoras is now imported

const EstructuraPresupuestaria = () => (
    <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold mb-4">Estructura Presupuestaria</h2>
        <p className="text-gray-600">Configuración de clasificadores de ingresos y gastos.</p>
    </div>
);

const CategoriasProgramaticas = () => (
    <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold mb-4">Categorías Programáticas</h2>
        <p className="text-gray-600">Definición de programas, proyectos y actividades.</p>
    </div>
);
const LeyPresupuestaria = () => (
    <div className="bg-white p-6 rounded-xl shadow-sm">
        <h2 className="text-xl font-bold mb-4">Ley de Presupuesto</h2>
        <p className="text-gray-600">Definición de partidas presupuestarias.</p>
    </div>
);

export default function Formulacion() {
    const [activeTab, setActiveTab] = useState('unidades');

    const navigationItems = [
        {
            id: 'unidades',
            title: 'Unidades Ejecutoras',
            description: 'Gestión de unidades administrativas y operativas.',
            color: 'blue'
        },
        {
            id: 'estructura',
            title: 'Estructura Presupuestaria',
            description: 'Clasificador de gastos.',
            color: 'purple'
        },
        {
            id: 'categorias',
            title: 'Categorías Programáticas',
            description: 'Definición de programas y proyectos.',
            color: 'emerald'
        },
        {
            id: 'presupuesto',
            title: 'Ley de Presupuesto',
            description: `Formulación Presupuestaria Año ${new Date().getFullYear()}`,
            color: 'red'
        }
    ];

    const renderContent = () => {
        switch (activeTab) {
            case 'unidades':
                return <UnidadesEjecutoras />;
            case 'estructura':
                return <EstructuraPresupuestaria />;
            case 'categorias':
                return <CategoriasProgramaticas />;
            case 'presupuesto':
                return <LeyPresupuestaria />;
            default:
                return <UnidadesEjecutoras />;
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-800">Formulación Presupuestaria</h1>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Left Column - Navigation (30%) */}
                <div className="w-full lg:w-[20%] space-y-4">
                    {navigationItems.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`
                                rounded-xl p-6 shadow-sm cursor-pointer transition-all duration-200
                                border-l-4
                                ${activeTab === item.id
                                    ? 'bg-blue-50 ring-2 ring-blue-100 shadow-md translate-x-2'
                                    : 'bg-white hover:shadow-md hover:translate-x-1'
                                }
                            `}
                            style={{ borderLeftColor: item.color === 'red' ? '#df0d0dff' : item.color === 'blue' ? '#3b82f6' : item.color === 'purple' ? '#a855f7' : '#10b981' }}
                        >
                            <h3 className={`text-lg font-bold mb-2 ${activeTab === item.id ? 'text-gray-900' : 'text-gray-700'}`}>
                                {item.title}
                            </h3>
                            <p className="text-gray-500 text-sm">{item.description}</p>
                        </div>
                    ))}
                </div>

                {/* Right Column - Content (70%) */}
                <div className="w-full lg:w-[80%]">
                    <div className="transition-opacity duration-300 ease-in-out">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
}
