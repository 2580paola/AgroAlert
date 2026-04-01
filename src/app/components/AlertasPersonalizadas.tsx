import { Bell, Plus, Settings, AlertTriangle } from "lucide-react";
import { alertasActivas, cultivos } from "../data/mockData";
import { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const severidadColors = {
  baja: "bg-blue-100 text-blue-800 border-blue-300",
  media: "bg-yellow-100 text-yellow-800 border-yellow-300",
  alta: "bg-orange-100 text-orange-800 border-orange-300",
  critica: "bg-red-100 text-red-800 border-red-300",
};

const tipoIcons = {
  helada: "❄️",
  lluvia: "🌧️",
  sequia: "☀️",
  viento: "💨",
  granizo: "🌨️",
};

interface ConfigAlerta {
  id: string;
  cultivo: string;
  zona: string;
  tipoAlerta: string[];
  umbralTemp: number;
  umbralLluvia: number;
  notificaciones: boolean;
}

export function AlertasPersonalizadas() {
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [configuraciones, setConfiguraciones] = useState<ConfigAlerta[]>([
    {
      id: "1",
      cultivo: "Maíz",
      zona: "Norte",
      tipoAlerta: ["helada", "lluvia"],
      umbralTemp: 5,
      umbralLluvia: 50,
      notificaciones: true,
    },
    {
      id: "2",
      cultivo: "Trigo",
      zona: "Sur",
      tipoAlerta: ["lluvia", "viento"],
      umbralTemp: 3,
      umbralLluvia: 40,
      notificaciones: true,
    },
  ]);

  const [nuevaConfig, setNuevaConfig] = useState({
    cultivo: "",
    zona: "",
    tipoAlerta: [] as string[],
    umbralTemp: 5,
    umbralLluvia: 50,
    notificaciones: true,
  });

  const agregarConfiguracion = () => {
    if (nuevaConfig.cultivo && nuevaConfig.zona && nuevaConfig.tipoAlerta.length > 0) {
      setConfiguraciones([
        ...configuraciones,
        {
          id: Date.now().toString(),
          ...nuevaConfig,
        },
      ]);
      setNuevaConfig({
        cultivo: "",
        zona: "",
        tipoAlerta: [],
        umbralTemp: 5,
        umbralLluvia: 50,
        notificaciones: true,
      });
      setMostrarFormulario(false);
    }
  };

  const toggleTipoAlerta = (tipo: string) => {
    setNuevaConfig((prev) => ({
      ...prev,
      tipoAlerta: prev.tipoAlerta.includes(tipo)
        ? prev.tipoAlerta.filter((t) => t !== tipo)
        : [...prev.tipoAlerta, tipo],
    }));
  };

  const eliminarConfiguracion = (id: string) => {
    setConfiguraciones(configuraciones.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-900">Alertas Personalizadas</h1>
          <p className="text-gray-600">
            Configure alertas específicas para sus cultivos
          </p>
        </div>
        <button
          onClick={() => setMostrarFormulario(!mostrarFormulario)}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all shadow-md"
        >
          <Plus className="w-5 h-5" />
          Nueva Alerta Personalizada
        </button>
      </div>

      {/* Formulario de Nueva Alerta */}
      {mostrarFormulario && (
        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200">
          <h2 className="font-semibold text-gray-900 mb-4">
            Configurar Nueva Alerta
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cultivo
              </label>
              <select
                value={nuevaConfig.cultivo}
                onChange={(e) =>
                  setNuevaConfig({ ...nuevaConfig, cultivo: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Seleccionar cultivo</option>
                {cultivos.map((c) => (
                  <option key={c.id} value={c.nombre}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zona
              </label>
              <select
                value={nuevaConfig.zona}
                onChange={(e) =>
                  setNuevaConfig({ ...nuevaConfig, zona: e.target.value })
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

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipos de Alerta
              </label>
              <div className="flex flex-wrap gap-2">
                {["helada", "lluvia", "sequia", "viento", "granizo"].map(
                  (tipo) => (
                    <button
                      key={tipo}
                      onClick={() => toggleTipoAlerta(tipo)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        nuevaConfig.tipoAlerta.includes(tipo)
                          ? "bg-green-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {tipoIcons[tipo as keyof typeof tipoIcons]} {tipo}
                    </button>
                  )
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Umbral de Temperatura (°C)
              </label>
              <input
                type="number"
                value={nuevaConfig.umbralTemp}
                onChange={(e) =>
                  setNuevaConfig({
                    ...nuevaConfig,
                    umbralTemp: Number(e.target.value),
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Alerta cuando la temperatura sea menor a este valor
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Umbral de Lluvia (mm)
              </label>
              <input
                type="number"
                value={nuevaConfig.umbralLluvia}
                onChange={(e) =>
                  setNuevaConfig({
                    ...nuevaConfig,
                    umbralLluvia: Number(e.target.value),
                  })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-1">
                Alerta cuando la precipitación supere este valor
              </p>
            </div>

            <div className="md:col-span-2 flex items-center gap-2">
              <input
                type="checkbox"
                id="notificaciones"
                checked={nuevaConfig.notificaciones}
                onChange={(e) =>
                  setNuevaConfig({
                    ...nuevaConfig,
                    notificaciones: e.target.checked,
                  })
                }
                className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
              />
              <label htmlFor="notificaciones" className="text-sm text-gray-700">
                Recibir notificaciones por email y SMS
              </label>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-6">
            <button
              onClick={agregarConfiguracion}
              className="w-full sm:w-auto px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
            >
              Guardar Configuración
            </button>
            <button
              onClick={() => setMostrarFormulario(false)}
              className="w-full sm:w-auto px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Alertas Activas */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-6 h-6 text-red-600" />
          <h2 className="font-semibold text-gray-900">
            Alertas Activas ({alertasActivas.filter((a) => a.activa).length})
          </h2>
        </div>
        <div className="space-y-3">
          {alertasActivas
            .filter((a) => a.activa)
            .map((alerta) => (
              <div
                key={alerta.id}
                className={`p-4 rounded-lg border-2 ${
                  severidadColors[alerta.severidad]
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{tipoIcons[alerta.tipo]}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold capitalize">
                        {alerta.tipo.replace("_", " ")} - Zona {alerta.zona}
                      </h3>
                      <span className="text-xs font-medium px-3 py-1 bg-white rounded-full">
                        {alerta.severidad.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm mb-2">{alerta.mensaje}</p>
                    <div className="flex items-center justify-between">
                      <p className="text-xs opacity-75">
                        {format(
                          new Date(alerta.fecha),
                          "dd/MM/yyyy 'a las' HH:mm",
                          { locale: es }
                        )}
                      </p>
                      <p className="text-xs font-medium">
                        Cultivos afectados: {alerta.cultivosAfectados.length}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Configuraciones Guardadas */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="w-6 h-6 text-green-600" />
          <h2 className="font-semibold text-gray-900">
            Configuraciones de Alertas ({configuraciones.length})
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {configuraciones.map((config) => (
            <div
              key={config.id}
              className="p-4 border-2 border-gray-200 rounded-lg hover:border-green-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {config.cultivo}
                  </h3>
                  <p className="text-sm text-gray-600">Zona: {config.zona}</p>
                </div>
                <button
                  onClick={() => eliminarConfiguracion(config.id)}
                  className="text-red-600 hover:text-red-700 text-sm font-medium"
                >
                  Eliminar
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap gap-1">
                  {config.tipoAlerta.map((tipo) => (
                    <span
                      key={tipo}
                      className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full"
                    >
                      {tipoIcons[tipo as keyof typeof tipoIcons]} {tipo}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="bg-blue-50 px-2 py-1 rounded">
                    <span className="text-gray-600">Temp:</span>{" "}
                    <span className="font-medium">&lt; {config.umbralTemp}°C</span>
                  </div>
                  <div className="bg-cyan-50 px-2 py-1 rounded">
                    <span className="text-gray-600">Lluvia:</span>{" "}
                    <span className="font-medium">
                      &gt; {config.umbralLluvia}mm
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs">
                  {config.notificaciones ? (
                    <>
                      <Bell className="w-3 h-3 text-green-600" />
                      <span className="text-green-600 font-medium">
                        Notificaciones activas
                      </span>
                    </>
                  ) : (
                    <span className="text-gray-500">Sin notificaciones</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {configuraciones.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No hay configuraciones de alertas guardadas</p>
            <p className="text-sm">
              Cree una nueva alerta personalizada para comenzar
            </p>
          </div>
        )}
      </div>

      {/* Historial de Alertas */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="font-semibold text-gray-900 mb-4">
          Historial de Alertas (Últimas 7 días)
        </h2>
        <div className="space-y-2">
          {alertasActivas.map((alerta) => (
            <div
              key={alerta.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{tipoIcons[alerta.tipo]}</span>
                <div>
                  <p className="font-medium text-gray-900 text-sm">
                    {alerta.tipo.charAt(0).toUpperCase() + alerta.tipo.slice(1)}{" "}
                    - {alerta.zona}
                  </p>
                  <p className="text-xs text-gray-600">
                    {format(new Date(alerta.fecha), "dd/MM/yyyy HH:mm")}
                  </p>
                </div>
              </div>
              <span
                className={`px-2 py-1 rounded text-xs font-medium ${
                  alerta.activa
                    ? "bg-red-100 text-red-800"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                {alerta.activa ? "Activa" : "Finalizada"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
