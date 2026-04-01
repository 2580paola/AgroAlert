import { 
  AlertTriangle, 
  Droplets, 
  Wind, 
  Thermometer, 
  TrendingUp,
  MapPin,
  Calendar
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  alertasActivas,
  datosClimaticosActuales,
  totalHectareas,
  cultivos,
  historicoTemperatura,
  historicoPrecipitacion,
  distribucionCultivos,
  pronosticos,
} from "../data/mockData";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Link } from "react-router";

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6"];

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

export function Dashboard() {
  const alertasActuales = alertasActivas.filter((a) => a.activa);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-900">Dashboard Principal</h1>
          <p className="text-gray-600">
            {format(new Date(), "EEEE, d 'de' MMMM 'de' yyyy", { locale: es })}
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow-sm">
          <MapPin className="w-5 h-5 text-green-600" />
          <span className="font-medium text-gray-900">Región Agrícola</span>
        </div>
      </div>

      {/* Alertas Activas */}
      {alertasActuales.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-6 h-6 text-red-600" />
              <h2 className="font-semibold text-gray-900">
                Alertas Activas ({alertasActuales.length})
              </h2>
            </div>
            <Link
              to="/alertas"
              className="text-sm text-green-600 hover:text-green-700 font-medium"
            >
              Ver todas →
            </Link>
          </div>
          <div className="space-y-3">
            {alertasActuales.map((alerta) => (
              <div
                key={alerta.id}
                className={`p-4 rounded-lg border-2 ${
                  severidadColors[alerta.severidad]
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{tipoIcons[alerta.tipo]}</span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold capitalize">
                        {alerta.tipo.replace("_", " ")} - {alerta.zona}
                      </h3>
                      <span className="text-xs font-medium px-2 py-1 bg-white rounded">
                        {alerta.severidad.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm">{alerta.mensaje}</p>
                    <p className="text-xs mt-2 opacity-75">
                      {format(new Date(alerta.fecha), "dd/MM/yyyy HH:mm")}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Métricas Principales */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Temperatura Actual</p>
              <p className="text-3xl font-bold mt-1">
                {datosClimaticosActuales.temperatura}°C
              </p>
              <p className="text-sm text-blue-100 mt-1">
                Sensación: {datosClimaticosActuales.sensacionTermica}°C
              </p>
            </div>
            <Thermometer className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-cyan-100 text-sm">Humedad</p>
              <p className="text-3xl font-bold mt-1">
                {datosClimaticosActuales.humedad}%
              </p>
              <p className="text-sm text-cyan-100 mt-1">
                Precipitación: {datosClimaticosActuales.precipitacion}mm
              </p>
            </div>
            <Droplets className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm">Viento</p>
              <p className="text-3xl font-bold mt-1">
                {datosClimaticosActuales.viento} km/h
              </p>
              <p className="text-sm text-emerald-100 mt-1">
                Presión: {datosClimaticosActuales.presion} hPa
              </p>
            </div>
            <Wind className="w-12 h-12 opacity-80" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Total Hectáreas</p>
              <p className="text-3xl font-bold mt-1">{totalHectareas}</p>
              <p className="text-sm text-green-100 mt-1">
                {cultivos.length} cultivos activos
              </p>
            </div>
            <TrendingUp className="w-12 h-12 opacity-80" />
          </div>
        </div>
      </div>

      {/* Gráficas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Histórico de Temperatura */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4">
            Histórico de Temperatura (7 días)
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={historicoTemperatura}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dia" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="max"
                stackId="1"
                stroke="#ef4444"
                fill="#fca5a5"
                name="Temp. Máxima"
              />
              <Area
                type="monotone"
                dataKey="min"
                stackId="2"
                stroke="#3b82f6"
                fill="#93c5fd"
                name="Temp. Mínima"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Precipitación */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4">
            Precipitación (7 días)
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={historicoPrecipitacion}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dia" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="mm" fill="#06b6d4" name="Precipitación (mm)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Distribución de Cultivos y Pronóstico */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Distribución de Cultivos */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="font-semibold text-gray-900 mb-4">
            Distribución de Cultivos por Hectáreas
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={distribucionCultivos}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ nombre, porcentaje }) =>
                  `${nombre} (${porcentaje.toFixed(1)}%)`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="hectareas"
              >
                {distribucionCultivos.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {distribucionCultivos.map((cultivo, index) => (
              <div key={cultivo.nombre} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-sm text-gray-700">
                  {cultivo.nombre}: {cultivo.hectareas} ha
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pronóstico de 3 días */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">
              Pronóstico Próximos 3 Días
            </h2>
            <Calendar className="w-5 h-5 text-green-600" />
          </div>
          <div className="space-y-4">
            {pronosticos.slice(0, 3).map((dia) => (
              <div
                key={dia.fecha}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {format(new Date(dia.fecha), "EEEE, d MMM", { locale: es })}
                  </p>
                  <p className="text-sm text-gray-600">{dia.condicion}</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">
                      {dia.tempMax}°
                    </p>
                    <p className="text-xs text-gray-500">Máx</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-blue-600">
                      {dia.tempMin}°
                    </p>
                    <p className="text-xs text-gray-500">Mín</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-semibold text-cyan-600">
                      {dia.precipitacion}mm
                    </p>
                    <p className="text-xs text-gray-500">Lluvia</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/pronosticos"
            className="mt-4 block text-center text-sm text-green-600 hover:text-green-700 font-medium"
          >
            Ver pronóstico extendido →
          </Link>
        </div>
      </div>

      {/* Cultivos Activos */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Cultivos Registrados</h2>
          <Link
            to="/cultivos"
            className="text-sm text-green-600 hover:text-green-700 font-medium"
          >
            Gestionar cultivos →
          </Link>
        </div>
        <div className="space-y-3 md:hidden">
          {cultivos.map((cultivo) => (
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
              <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-gray-700">
                <p>Zona: {cultivo.zona}</p>
                <p>{cultivo.hectareas} ha</p>
                <p className="col-span-2">
                  Siembra: {format(new Date(cultivo.fechaSiembra), "dd/MM/yyyy")}
                </p>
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
                  Zona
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
              </tr>
            </thead>
            <tbody>
              {cultivos.map((cultivo) => (
                <tr key={cultivo.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">
                    {cultivo.nombre}
                  </td>
                  <td className="py-3 px-4 text-gray-700">{cultivo.zona}</td>
                  <td className="py-3 px-4 text-gray-700">
                    {cultivo.hectareas} ha
                  </td>
                  <td className="py-3 px-4 text-gray-700">
                    {format(new Date(cultivo.fechaSiembra), "dd/MM/yyyy")}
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
