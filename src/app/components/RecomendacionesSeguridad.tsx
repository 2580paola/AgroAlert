import { Shield, AlertCircle, CheckCircle, Info } from "lucide-react";
import { recomendaciones, cultivos, alertasActivas } from "../data/mockData";
import { useState } from "react";

const prioridadColors = {
  alta: "border-red-300 bg-red-50",
  media: "border-yellow-300 bg-yellow-50",
  baja: "border-blue-300 bg-blue-50",
};

const prioridadIcons = {
  alta: <AlertCircle className="w-5 h-5 text-red-600" />,
  media: <Info className="w-5 h-5 text-yellow-600" />,
  baja: <CheckCircle className="w-5 h-5 text-blue-600" />,
};

const categoriaIcons = {
  riego: "💧",
  proteccion: "🛡️",
  fertilizacion: "🌱",
  cosecha: "🌾",
};

export function RecomendacionesSeguridad() {
  const [filtroCategoria, setFiltroCategoria] = useState<string | null>(null);
  const [filtroPrioridad, setFiltroPrioridad] = useState<string | null>(null);

  const recomendacionesFiltradas = recomendaciones.filter((rec) => {
    if (filtroCategoria && rec.categoria !== filtroCategoria) return false;
    if (filtroPrioridad && rec.prioridad !== filtroPrioridad) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-900">
            Recomendaciones de Seguridad
          </h1>
          <p className="text-gray-600">
            Guía para el cuidado óptimo de tus cultivos según condiciones
            climáticas
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg">
          <Shield className="w-5 h-5" />
          <span className="text-sm font-medium">
            {recomendaciones.length} Recomendaciones Activas
          </span>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Filtros</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Filtro por Categoría */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Por Categoría
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFiltroCategoria(null)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  filtroCategoria === null
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Todas
              </button>
              {["riego", "proteccion", "fertilizacion", "cosecha"].map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setFiltroCategoria(cat)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      filtroCategoria === cat
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {categoriaIcons[cat as keyof typeof categoriaIcons]}{" "}
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Filtro por Prioridad */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Por Prioridad
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFiltroPrioridad(null)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  filtroPrioridad === null
                    ? "bg-green-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Todas
              </button>
              {["alta", "media", "baja"].map((pri) => (
                <button
                  key={pri}
                  onClick={() => setFiltroPrioridad(pri)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    filtroPrioridad === pri
                      ? "bg-green-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {pri.charAt(0).toUpperCase() + pri.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recomendaciones */}
      <div className="space-y-4">
        {recomendacionesFiltradas.map((recomendacion) => (
          <div
            key={recomendacion.id}
            className={`bg-white rounded-xl shadow-lg p-6 border-l-4 ${
              prioridadColors[recomendacion.prioridad]
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0">
                {prioridadIcons[recomendacion.prioridad]}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900 text-lg">
                      {recomendacion.titulo}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs px-2 py-1 bg-white rounded-full font-medium capitalize">
                        {
                          categoriaIcons[
                            recomendacion.categoria as keyof typeof categoriaIcons
                          ]
                        }{" "}
                        {recomendacion.categoria}
                      </span>
                      <span
                        className={`text-xs px-2 py-1 bg-white rounded-full font-medium capitalize ${
                          recomendacion.prioridad === "alta"
                            ? "text-red-700"
                            : recomendacion.prioridad === "media"
                            ? "text-yellow-700"
                            : "text-blue-700"
                        }`}
                      >
                        Prioridad: {recomendacion.prioridad}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4">{recomendacion.descripcion}</p>

                <div>
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Aplicable a:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {recomendacion.cultivosAplicables.map((cultivoNombre) => (
                      <span
                        key={cultivoNombre}
                        className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                      >
                        {cultivoNombre}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {recomendacionesFiltradas.length === 0 && (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Shield className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-gray-600 mb-2">
              No hay recomendaciones para los filtros seleccionados
            </p>
            <button
              onClick={() => {
                setFiltroCategoria(null);
                setFiltroPrioridad(null);
              }}
              className="text-sm text-green-600 hover:text-green-700 font-medium"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {/* Protocolos de Emergencia */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl shadow-lg p-6 border-2 border-red-200">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-6 h-6 text-red-600" />
          <h2 className="font-semibold text-gray-900">
            Protocolos de Emergencia
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-red-800 mb-2 flex items-center gap-2">
              ❄️ Ante Heladas
            </h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Activar sistemas de riego por aspersión</li>
              <li>• Cubrir cultivos sensibles con mantas térmicas</li>
              <li>• Encender calentadores en áreas críticas</li>
              <li>• Monitorear temperatura cada 2 horas</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-blue-800 mb-2 flex items-center gap-2">
              🌧️ Ante Lluvias Intensas
            </h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Verificar sistemas de drenaje</li>
              <li>• Proteger zonas con riesgo de encharcamiento</li>
              <li>• Suspender aplicaciones de fertilizantes</li>
              <li>• Asegurar estructuras e invernaderos</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-yellow-800 mb-2 flex items-center gap-2">
              💨 Ante Vientos Fuertes
            </h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Reforzar tutores y estructuras</li>
              <li>• Retirar elementos móviles del campo</li>
              <li>• Proteger cultivos de porte alto</li>
              <li>• Revisar sistemas de riego aéreo</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-orange-800 mb-2 flex items-center gap-2">
              ☀️ Ante Sequía
            </h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Optimizar calendario de riego</li>
              <li>• Aplicar mulching para retener humedad</li>
              <li>• Priorizar cultivos de mayor valor</li>
              <li>• Considerar cultivos resistentes</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contactos de Emergencia */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="font-semibold text-gray-900 mb-4">
          Contactos de Emergencia
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg border border-green-200">
            <h3 className="font-medium text-gray-900 mb-2">
              Asesoría Técnica
            </h3>
            <p className="text-2xl font-bold text-green-700 mb-1">
              800-AGRO-911
            </p>
            <p className="text-xs text-gray-600">Disponible 24/7</p>
          </div>

          <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
            <h3 className="font-medium text-gray-900 mb-2">
              Servicios Meteorológicos
            </h3>
            <p className="text-2xl font-bold text-blue-700 mb-1">
              800-CLIMA-01
            </p>
            <p className="text-xs text-gray-600">Información actualizada</p>
          </div>

          <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border border-orange-200">
            <h3 className="font-medium text-gray-900 mb-2">Emergencias</h3>
            <p className="text-2xl font-bold text-red-700 mb-1">911</p>
            <p className="text-xs text-gray-600">
              Protección Civil y Emergencias
            </p>
          </div>
        </div>
      </div>

      {/* Alertas Relacionadas */}
      {alertasActivas.filter((a) => a.activa).length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4">
            Recomendaciones según Alertas Activas
          </h2>
          <div className="space-y-3">
            {alertasActivas
              .filter((a) => a.activa)
              .map((alerta) => {
                const recsRelacionadas = recomendaciones.filter(
                  (rec) =>
                    (alerta.tipo === "helada" &&
                      rec.categoria === "proteccion") ||
                    (alerta.tipo === "lluvia" && rec.categoria === "riego")
                );

                return (
                  <div
                    key={alerta.id}
                    className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 mb-1">
                          Alerta de {alerta.tipo} en zona {alerta.zona}
                        </h3>
                        <p className="text-sm text-gray-700 mb-2">
                          {alerta.mensaje}
                        </p>
                        {recsRelacionadas.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-yellow-200">
                            <p className="text-xs font-medium text-gray-600 mb-2">
                              Acciones recomendadas:
                            </p>
                            <ul className="space-y-1">
                              {recsRelacionadas.map((rec) => (
                                <li
                                  key={rec.id}
                                  className="text-sm text-gray-700"
                                >
                                  • {rec.titulo}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}
