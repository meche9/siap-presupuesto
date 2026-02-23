import { useState } from 'react';
import UnidadesEjecutoras from './UnidadesEjecutoras';
import NavCard from '../../../components/ui/NavCard';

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
                        <NavCard
                            key={item.id}
                            title={item.title}
                            description={item.description}
                            isActive={activeTab === item.id}
                            onClick={() => setActiveTab(item.id)}
                            color={item.color}
                        />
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
