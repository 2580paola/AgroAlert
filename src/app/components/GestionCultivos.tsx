import { Sprout, Plus, MapPin, Calendar, TrendingUp, Edit, Trash2 } from "lucide-react";
import { cultivos as cultivosIniciales } from "../data/mockData";
import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface Cultivo {
  id: string;
  nombre: string;
  zona: string;
  hectareas: number;
  fechaSiembra: string;
  estado: "activo" | "en_desarrollo" | "cosecha";
  coordenadas: { lat: number; lng: number };
}

export function GestionCultivos() {
  const [cultivos, setCultivos] = useState<Cultivo[]>(cultivosIniciales);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [cultivoEditando, setCultivoEditando] = useState<string | null>(null);
  const [formulario, setFormulario] = useState({
    nombre: "",
    zona: "",
    hectareas: 0,
    fechaSiembra: "",
    estado: "activo" as "activo" | "en_desarrollo" | "cosecha",
  });

  const totalHectareas = cultivos.reduce((sum, c) => sum + c.hectareas, 0);

  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      zona: "",
      hectareas: 0,
      fechaSiembra: "",
      estado: "activo",
    });
    setCultivoEditando(null);
    setMostrarFormulario(false);
  };

  const agregarCultivo = () => {
    if (
      formulario.nombre &&
      formulario.zona &&
      formulario.hectareas > 0 &&
      formulario.fechaSiembra
    ) {
      const nuevoCultivo: Cultivo = {
        id: Date.now().toString(),
        ...formulario,
        coordenadas: {
          lat: 20.4 + Math.random() * 0.3,
          lng: -100.3 + Math.random() * 0.3,
        },
      };
      setCultivos([...cultivos, nuevoCultivo]);
      limpiarFormulario();
    }
  };

  const editarCultivo = (id: string) => {
    const cultivo = cultivos.find((c) => c.id === id);
    if (cultivo) {
      setFormulario({
        nombre: cultivo.nombre,
        zona: cultivo.zona,
        hectareas: cultivo.hectareas,
        fechaSiembra: cultivo.fechaSiembra,
        estado: cultivo.estado,
      });
      setCultivoEditando(id);
      setMostrarFormulario(true);
    }
  };

  const guardarEdicion = () => {
    if (cultivoEditando) {
      setCultivos(
        cultivos.map((c) =>
          c.id === cultivoEditando
            ? { ...c, ...formulario }
            : c
        )
      );
      limpiarFormulario();
    }
  };

  const eliminarCultivo = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este cultivo?")) {
      setCultivos(cultivos.filter((c) => c.id !== id));
    }
  };

  const cultivosPorZona = cultivos.reduce((acc, cultivo) => {
    if (!acc[cultivo.zona]) {
      acc[cultivo.zona] = [];
    }
    acc[cultivo.zona].push(cultivo);
    return acc;
  }, {} as Record<string, Cultivo[]>);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-900">Gestión de Cultivos</h1>
          <p className="text-gray-600">
            Registra y administra tus cultivos por zona
          </p>
        </div>
        <button
          onClick={() => {
            limpiarFormulario();
            setMostrarFormulario(!mostrarFormulario);
          }}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-md"
        >
          <Plus className="w-5 h-5" />
          Registrar Nuevo Cultivo
        </button>
      </div>

      {/* Estadísticas Generales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Sprout className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">{cultivos.length}</p>
          <p className="text-sm text-green-100 mt-1">Cultivos Registrados</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <TrendingUp className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">{totalHectareas}</p>
          <p className="text-sm text-blue-100 mt-1">Hectáreas Totales</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <MapPin className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">
            {Object.keys(cultivosPorZona).length}
          </p>
          <p className="text-sm text-orange-100 mt-1">Zonas Activas</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">
            {
              cultivos.filter((c) => c.estado === "en_desarrollo")
                .length
            }
          </p>
          <p className="text-sm text-purple-100 mt-1">En Desarrollo</p>
        </div>
      </div>

      {/* Formulario de Registro/Edición */}
      {mostrarFormulario && (
        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200">
          <h2 className="font-semibold text-gray-900 mb-4">
            {cultivoEditando ? "Editar Cultivo" : "Registrar Nuevo Cultivo"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Cultivo *
              </label>
              <input
                type="text"
                value={formulario.nombre}
                onChange={(e) =>
                  setFormulario({ ...formulario, nombre: e.target.value })
                }
                placeholder="Ej: Maíz, Trigo, Tomate"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zona *
              </label>
              <select
                value={formulario.zona}
                onChange={(e) =>
                  setFormulario({ ...formulario, zona: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Seleccionar zona</option>
                <option value="Norte">Norte</option>
                <option value="Sur">Sur</option>
                <option value="Este">Este</option>
                <option value="Oeste">Oeste</option>
                <option value="Centro">Centro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Hectáreas *
              </label>
              <input
                type="number"
                value={formulario.hectareas || ""}
                onChange={(e) =>
                  setFormulario({
                    ...formulario,
                    hectareas: Number(e.target.value),
                  })
                }
                placeholder="Ej: 50"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de Siembra *
              </label>
              <input
                type="date"
                value={formulario.fechaSiembra}
                onChange={(e) =>
                  setFormulario({
                    ...formulario,
                    fechaSiembra: e.target.value,
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Estado del Cultivo *
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  { value: "activo", label: "Activo" },
                  { value: "en_desarrollo", label: "En Desarrollo" },
                  { value: "cosecha", label: "Listo para Cosecha" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      setFormulario({
                        ...formulario,
                        estado: option.value as any,
                      })
                    }
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      formulario.estado === option.value
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-6">
            {cultivoEditando ? (
              <button
                onClick={guardarEdicion}
                className="w-full sm:w-auto px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                Guardar Cambios
              </button>
            ) : (
              <button
                onClick={agregarCultivo}
                className="w-full sm:w-auto px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                Registrar Cultivo
              </button>
            )}
            <button
              onClick={limpiarFormulario}
              className="w-full sm:w-auto px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Listado de Cultivos por Zona */}
      <div className="space-y-6">
        {Object.entries(cultivosPorZona).map(([zona, cultivosZona]) => {
          const hectareasZona = cultivosZona.reduce(
            (sum, c) => sum + c.hectareas,
            0
          );
          return (
            <div key={zona} className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-6 h-6 text-green-600" />
                  <div>
                    <h2 className="font-semibold text-gray-900">Zona {zona}</h2>
                    <p className="text-sm text-gray-600">
                      {cultivosZona.length} cultivos • {hectareasZona} hectáreas
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 md:hidden">
                {cultivosZona.map((cultivo) => (
                  <div key={cultivo.id} className="rounded-lg border border-gray-200 p-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-gray-900">{cultivo.nombre}</p>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          cultivo.estado === "activo"
                            ? "bg-green-100 text-green-800"
                            : cultivo.estado === "en_desarrollo"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-orange-100 text-orange-800"
                        }`}
                      >
                        {cultivo.estado.replace("_", " ")}
                      </span>
                    </div>
                    <div className="mt-3 space-y-1 text-sm text-gray-700">
                      <p>Hectáreas: {cultivo.hectareas} ha</p>
                      <p>
                        Siembra: {format(new Date(cultivo.fechaSiembra), "dd MMM yyyy", { locale: es })}
                      </p>
                      <p className="text-xs text-gray-600">
                        Coordenadas: {cultivo.coordenadas.lat.toFixed(4)}, {cultivo.coordenadas.lng.toFixed(4)}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() => editarCultivo(cultivo.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => eliminarCultivo(cultivo.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Eliminar"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        Cultivo
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        Hectáreas
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        Fecha Siembra
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        Estado
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        Coordenadas
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                        Acciones
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {cultivosZona.map((cultivo) => (
                      <tr
                        key={cultivo.id}
                        className="border-b hover:bg-gray-50"
                      >
                        <td className="py-3 px-4 font-medium text-gray-900">
                          {cultivo.nombre}
                        </td>
                        <td className="py-3 px-4 text-gray-700">
                          {cultivo.hectareas} ha
                        </td>
                        <td className="py-3 px-4 text-gray-700">
                          {format(
                            new Date(cultivo.fechaSiembra),
                            "dd MMM yyyy",
                            { locale: es }
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              cultivo.estado === "activo"
                                ? "bg-green-100 text-green-800"
                                : cultivo.estado === "en_desarrollo"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-orange-100 text-orange-800"
                            }`}
                          >
                            {cultivo.estado.replace("_", " ")}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs text-gray-600">
                          {cultivo.coordenadas.lat.toFixed(4)},{" "}
                          {cultivo.coordenadas.lng.toFixed(4)}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => editarCultivo(cultivo.id)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Editar"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => eliminarCultivo(cultivo.id)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Eliminar"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>

      {cultivos.length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Sprout className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600 mb-2">
            No hay cultivos registrados
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Comienza registrando tu primer cultivo
          </p>
          <button
            onClick={() => setMostrarFormulario(true)}
            className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
          >
            Registrar Primer Cultivo
          </button>
        </div>
      )}

      {/* Consulta de Servicios Climáticos */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-6 border border-blue-200">
        <h2 className="font-semibold text-gray-900 mb-3">
          Consulta de Servicios Climáticos
        </h2>
        <p className="text-sm text-gray-700 mb-4">
          Los datos climáticos para cada cultivo se obtienen automáticamente
          según su ubicación geográfica mediante la integración con:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-1">OpenWeather API</h3>
            <p className="text-xs text-gray-600">
              Datos en tiempo real y pronósticos extendidos
            </p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-1">WeatherAPI</h3>
            <p className="text-xs text-gray-600">
              Alertas meteorológicas y datos históricos
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
