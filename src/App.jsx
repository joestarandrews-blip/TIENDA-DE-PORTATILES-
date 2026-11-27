import { Route, Routes } from "react-router-dom";

function BaseTemporal() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 text-center">
      <div className="max-w-md">
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
          Tienda de Portátiles
        </h1>
        <p className="mt-3 text-slate-600">
          Estructura base lista. Las vistas se agregarán en los próximos pasos.
        </p>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<BaseTemporal />} />
    </Routes>
  );
}
