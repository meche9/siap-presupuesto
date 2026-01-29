import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import FormulacionPresupuestaria from './features/pages/Formulacion/FormulacionPresupuestaria';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="formulacion" element={<FormulacionPresupuestaria />} />

          {/* Placeholders for other routes */}
          <Route path="planificacion" element={<div className="p-10">Módulo de Planificación (En Construcción)</div>} />
          <Route path="ejecucion" element={<div className="p-10">Módulo de Ejecución (En Construcción)</div>} />
          <Route path="configuracion" element={<div className="p-10">Configuración (En Construcción)</div>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}