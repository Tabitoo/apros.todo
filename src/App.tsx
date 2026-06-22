import { useState } from "react";

interface Tarea {
  id: number;
  texto: string;
  completada: boolean;
}

const tareasIniciales: Tarea[] = [
  { id: 1, texto: "Revisar diseño responsive",        completada: false },
  { id: 2, texto: "Validar formulario de contacto",   completada: false },
  { id: 3, texto: "Actualizar contenido del sitio web", completada: true },
];

export default function App() {
  const [tareas, setTareas] = useState<Tarea[]>(tareasIniciales);
  const [input, setInput]   = useState<string>("");

  const agregarTarea = () => {
    if (!input.trim()) return;
    const nueva: Tarea = {
      id: Date.now(),
      texto: input.trim(),
      completada: false,
    };
    setTareas(prev => [...prev, nueva]);
    setInput("");
  };

  const toggleTarea = (id: number) => {
    setTareas(prev =>
      prev.map(t => t.id === id ? { ...t, completada: !t.completada } : t)
    );
  };

  const eliminarTarea = (id: number) => {
    setTareas(prev => prev.filter(t => t.id !== id));
  };

  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-16 px-4">
      <div className="bg-white text-black rounded-2xl shadow-md w-full max-w-lg p-6">

        <h1 className="text-2xl font-bold text-black mb-1">Lista de Tareas</h1>
        <p className="text-sm text-gray-500 mb-6">
          {completadas} de {total} tareas completadas
        </p>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && agregarTarea()}
            placeholder="Nueva tarea..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={agregarTarea}
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Agregar
          </button>
        </div>

        <ul className="space-y-2">
          {tareas.map(tarea => (
            <li
              key={tarea.id}
              className="flex items-center justify-between gap-3 p-3 rounded-lg border border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={tarea.completada}
                  onChange={() => toggleTarea(tarea.id)}
                  className="w-4 h-4 accent-blue-500 cursor-pointer"
                />
                <span className={`text-sm ${tarea.completada ? "line-through text-gray-400" : "text-gray-700"}`}>
                  {tarea.texto}
                </span>
              </div>

              <button
                onClick={() => eliminarTarea(tarea.id)}
                className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {tareas.length === 0 && (
          <p className="text-center text-gray-400 text-sm mt-6">
            No hay tareas.
          </p>
        )}

      </div>
    </div>
  );
}