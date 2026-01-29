import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { Users, DollarSign, ShoppingCart, Activity } from 'lucide-react';
import { DashboardCard } from '../components/ui/DashboardCard';

// Mock Data
const data = [
    { name: 'Ene', Ingresos: 4000, Gastos: 2400 },
    { name: 'Feb', Ingresos: 3000, Gastos: 1398 },
    { name: 'Mar', Ingresos: 2000, Gastos: 9800 },
    { name: 'Abr', Ingresos: 2780, Gastos: 3908 },
    { name: 'May', Ingresos: 1890, Gastos: 4800 },
    { name: 'Jun', Ingresos: 2390, Gastos: 3800 },
    { name: 'Jul', Ingresos: 3490, Gastos: 4300 },
];

const pieData = [
    { name: 'Servicios', value: 400 },
    { name: 'Obras', value: 300 },
    { name: 'Personal', value: 300 },
    { name: 'Suministros', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Dashboard() {
    return (
        <div className="space-y-6">
            {/* Top Cards Grid - Overlapping the Header */}
            <div className="relative z-10 mt-0 grid grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-4">
                <DashboardCard
                    title="Presupuesto Total"
                    value="$12.5M"
                    icon={DollarSign}
                    trend="+12% vs mes anterior"
                    colorClass="bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-yellow-400/50"
                />
                <DashboardCard
                    title="Ejecutado"
                    value="$4.2M"
                    icon={Activity}
                    trend="+5% cumplimiento"
                    colorClass="bg-gradient-to-r from-emerald-500 to-emerald-600"
                />
                <DashboardCard
                    title="Proveedores"
                    value="1,240"
                    icon={Users}
                    trend="+18 nuevos"
                    colorClass="bg-gradient-to-r from-purple-500 to-purple-600"
                />
                <DashboardCard
                    title="Ordenes de Compra"
                    value="345"
                    icon={ShoppingCart}
                    trend="85 pendientes"
                    colorClass="bg-gradient-to-r from-orange-500 to-orange-600"
                />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Main Bar Chart */}
                <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
                    <h3 className="mb-4 text-lg font-bold text-gray-800">Ejecución Presupuestaria Anual</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorIngresos" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorGastos" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Area type="monotone" dataKey="Ingresos" stroke="#3b82f6" fillOpacity={1} fill="url(#colorIngresos)" />
                                <Area type="monotone" dataKey="Gastos" stroke="#10b981" fillOpacity={1} fill="url(#colorGastos)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Donut Chart */}
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <h3 className="mb-4 text-lg font-bold text-gray-800">Distribución de Gastos</h3>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="mt-4 grid grid-cols-2 gap-2">
                            {pieData.map((entry, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                                    <span className="text-xs text-gray-600">{entry.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
