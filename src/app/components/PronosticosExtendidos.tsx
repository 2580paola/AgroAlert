import { Calendar, TrendingUp, Cloud, Sun, CloudRain, Wind } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { pronosticos } from "../data/mockData";
import { format, addDays } from "date-fns";
import { es } from "date-fns/locale";

const condicionIcons = {
  Soleado: "☀️",
  "Parcialmente nublado": "⛅",
  Nublado: "☁️",
  Lluvioso: "🌧️",
  Tormentoso: "⛈️",
};

// Generar pronóstico extendido de 14 días
const pronosticoExtendido = [...pronosticos];
for (let i = 7; i < 14; i++) {
  pronosticoExtendido.push({
    fecha: format(addDays(new Date("2026-03-09"), i), "yyyy-MM-dd"),
    tempMax: 20 + Math.random() * 8,
    tempMin: 5 + Math.random() * 8,
    precipitacion: Math.random() * 50,
    humedad: 50 + Math.random() * 30,
    viento: 10 + Math.random() * 15,
    condicion:
      Math.random() > 0.5
        ? "Soleado"
        : Math.random() > 0.5
        ? "Nublado"
        : "Lluvioso",
  });
}

export function PronosticosExtendidos() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-900">Pronósticos Extendidos</h1>
          <p className="text-gray-600">Predicción del clima para los próximos 14 días</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-800 rounded-lg">
          <Calendar className="w-5 h-5" />
          <span className="text-sm font-medium">Actualizado hoy</span>
        </div>
      </div>

      {/* Resumen Semanal */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Sun className="w-8 h-8" />
            <span className="text-sm opacity-90">Esta semana</span>
          </div>
          <p className="text-3xl font-bold mb-1">
            {Math.round(
              pronosticoExtendido
                .slice(0, 7)
                .reduce((acc, p) => acc + p.tempMax, 0) / 7
            )}
            °C
          </p>
          <p className="text-sm opacity-90">Temperatura promedio máxima</p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <CloudRain className="w-8 h-8" />
            <span className="text-sm opacity-90">Esta semana</span>
          </div>
          <p className="text-3xl font-bold mb-1">
            {Math.round(
              pronosticoExtendido
                .slice(0, 7)
                .reduce((acc, p) => acc + p.precipitacion, 0)
            )}{" "}
            mm
          </p>
          <p className="text-sm opacity-90">Precipitación acumulada</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Wind className="w-8 h-8" />
            <span className="text-sm opacity-90">Esta semana</span>
          </div>
          <p className="text-3xl font-bold mb-1">
            {Math.round(
              pronosticoExtendido
                .slice(0, 7)
                .reduce((acc, p) => acc + p.viento, 0) / 7
            )}{" "}
            km/h
          </p>
          <p className="text-sm opacity-90">Velocidad del viento promedio</p>
        </div>
      </div>

      {/* Pronóstico Detallado por Días */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="font-semibold text-gray-900 mb-4">
          Pronóstico Diario (14 días)
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {pronosticoExtendido.map((dia, index) => (
            <div
              key={dia.fecha}
              className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                index === 0
                  ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-300"
                  : "bg-gray-50 border-gray-200 hover:border-green-300"
              }`}
            >
              <div className="text-center mb-3">
                <p className="font-semibold text-gray-900">
                  {format(new Date(dia.fecha), "EEEE", { locale: es })}
                </p>
                <p className="text-sm text-gray-600">
                  {format(new Date(dia.fecha), "d MMM", { locale: es })}
                </p>
                {index === 0 && (
                  <span className="text-xs bg-green-500 text-white px-2 py-1 rounded-full mt-1 inline-block">
                    HOY
                  </span>
                )}
              </div>

              <div className="text-center mb-3">
                <span className="text-4xl">
                  {
                    condicionIcons[
                      dia.condicion as keyof typeof condicionIcons
                    ]
                  }
                </span>
                <p className="text-xs text-gray-600 mt-1">{dia.condicion}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Máx</span>
                  <span className="font-bold text-red-600">
                    {Math.round(dia.tempMax)}°C
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Mín</span>
                  <span className="font-bold text-blue-600">
                    {Math.round(dia.tempMin)}°C
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Lluvia</span>
                  <span className="font-medium text-cyan-600">
                    {Math.round(dia.precipitacion)}mm
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Humedad</span>
                  <span className="font-medium">{Math.round(dia.humedad)}%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Viento</span>
                  <span className="font-medium">
                    {Math.round(dia.viento)} km/h
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gráficas de Tendencias */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperatura */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-red-600" />
            <h2 className="font-semibold text-gray-900">
              Tendencia de Temperatura
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={pronosticoExtendido}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="fecha"
                tickFormatter={(date) =>
                  format(new Date(date), "dd/MM", { locale: es })
                }
              />
              <YAxis />
              <Tooltip
                labelFormatter={(date) =>
                  format(new Date(date), "dd MMM yyyy", { locale: es })
                }
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="tempMax"
                stackId="1"
                stroke="#ef4444"
                fill="#fca5a5"
                name="Temp. Máxima (°C)"
              />
              <Area
                type="monotone"
                dataKey="tempMin"
                stackId="2"
                stroke="#3b82f6"
                fill="#93c5fd"
                name="Temp. Mínima (°C)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Precipitación */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <CloudRain className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold text-gray-900">
              Precipitación Esperada
            </h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={pronosticoExtendido}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="fecha"
                tickFormatter={(date) =>
                  format(new Date(date), "dd/MM", { locale: es })
                }
              />
              <YAxis />
              <Tooltip
                labelFormatter={(date) =>
                  format(new Date(date), "dd MMM yyyy", { locale: es })
                }
              />
              <Legend />
              <Bar
                dataKey="precipitacion"
                fill="#06b6d4"
                name="Precipitación (mm)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Humedad */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Cloud className="w-5 h-5 text-cyan-600" />
            <h2 className="font-semibold text-gray-900">Humedad Relativa</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={pronosticoExtendido}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="fecha"
                tickFormatter={(date) =>
                  format(new Date(date), "dd/MM", { locale: es })
                }
              />
              <YAxis domain={[0, 100]} />
              <Tooltip
                labelFormatter={(date) =>
                  format(new Date(date), "dd MMM yyyy", { locale: es })
                }
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="humedad"
                stroke="#06b6d4"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Humedad (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Viento */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-4">
            <Wind className="w-5 h-5 text-green-600" />
            <h2 className="font-semibold text-gray-900">Velocidad del Viento</h2>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={pronosticoExtendido}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="fecha"
                tickFormatter={(date) =>
                  format(new Date(date), "dd/MM", { locale: es })
                }
              />
              <YAxis />
              <Tooltip
                labelFormatter={(date) =>
                  format(new Date(date), "dd MMM yyyy", { locale: es })
                }
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="viento"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ r: 3 }}
                name="Viento (km/h)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Análisis y Recomendaciones */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-6 border border-blue-200">
        <h2 className="font-semibold text-gray-900 mb-4">
          Análisis del Pronóstico
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">Próxima Semana</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600">•</span>
                Temperaturas estables entre 19°C y 25°C
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">•</span>
                Precipitaciones esperadas en 3 días
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600">•</span>
                Alerta de heladas para el martes en zonas altas
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-2">Recomendaciones</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-green-600">✓</span>
                Condiciones óptimas para aplicación de fertilizantes
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600">✓</span>
                Ajustar sistema de riego según precipitaciones
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-600">⚠</span>
                Preparar protección contra heladas
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>Nota:</strong> Los pronósticos son generados mediante la
            integración con OpenWeather y WeatherAPI. La precisión puede variar
            según las condiciones locales.
          </p>
        </div>
      </div>
    </div>
  );
}
