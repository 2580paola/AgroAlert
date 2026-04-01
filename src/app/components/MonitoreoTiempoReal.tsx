import {
  Thermometer,
  Droplets,
  Wind,
  Gauge,
  Eye,
  Activity,
  TrendingUp,
} from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { datosClimaticosActuales } from "../data/mockData";
import { useState, useEffect } from "react";

// Simulación de datos en tiempo real
const generateRealtimeData = () => {
  const now = new Date();
  const data = [];
  for (let i = 11; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5 * 60000); // Cada 5 minutos
    data.push({
      tiempo: time.toLocaleTimeString("es-ES", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      temperatura: 18 + Math.random() * 3,
      humedad: 60 + Math.random() * 10,
      viento: 10 + Math.random() * 5,
    });
  }
  return data;
};

export function MonitoreoTiempoReal() {
  const [datosRealTime, setDatosRealTime] = useState(generateRealtimeData());
  const [ultimaActualizacion, setUltimaActualizacion] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setDatosRealTime((prev) => {
        const newData = [...prev.slice(1)];
        const now = new Date();
        newData.push({
          tiempo: now.toLocaleTimeString("es-ES", {
            hour: "2-digit",
            minute: "2-digit",
          }),
          temperatura: 18 + Math.random() * 3,
          humedad: 60 + Math.random() * 10,
          viento: 10 + Math.random() * 5,
        });
        return newData;
      });
      setUltimaActualizacion(new Date());
    }, 10000); // Actualizar cada 10 segundos (simulación)

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-900">Monitoreo en Tiempo Real</h1>
          <p className="text-gray-600">
            Datos climáticos actualizados automáticamente
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-800 rounded-lg">
          <Activity className="w-5 h-5 animate-pulse" />
          <span className="text-sm font-medium">
            Última actualización: {ultimaActualizacion.toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Índices de Calidad Agrícola */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <h2 className="font-semibold text-gray-900">
            Índices de Calidad Agrícola
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Condiciones para Riego
              </span>
              <span className="text-sm font-semibold text-green-600">
                Óptimas
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: "85%" }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">85% de condiciones ideales</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Riesgo de Heladas
              </span>
              <span className="text-sm font-semibold text-orange-600">
                Medio
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-orange-400 to-orange-600 h-3 rounded-full transition-all duration-500"
                style={{ width: "45%" }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Precaución recomendada</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Estrés Hídrico
              </span>
              <span className="text-sm font-semibold text-blue-600">Bajo</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: "25%" }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Niveles de humedad adecuados</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Condiciones de Aplicación
              </span>
              <span className="text-sm font-semibold text-green-600">
                Buenas
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: "75%" }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Ideal para aplicaciones</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Riesgo de Plagas
              </span>
              <span className="text-sm font-semibold text-yellow-600">
                Moderado
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all duration-500"
                style={{ width: "55%" }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Monitoreo constante sugerido</p>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Índice de Crecimiento
              </span>
              <span className="text-sm font-semibold text-emerald-600">
                Alto
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-3 rounded-full transition-all duration-500"
                style={{ width: "78%" }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Condiciones favorables</p>
          </div>
        </div>
      </div>

      {/* Métricas Principales en Tiempo Real */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-red-100 rounded-lg">
              <Thermometer className="w-6 h-6 text-red-600" />
            </div>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              En vivo
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Temperatura</h3>
          <p className="text-3xl font-bold text-gray-900">
            {datosClimaticosActuales.temperatura}°C
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Sensación térmica: {datosClimaticosActuales.sensacionTermica}°C
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Droplets className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              En vivo
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Humedad Relativa</h3>
          <p className="text-3xl font-bold text-gray-900">
            {datosClimaticosActuales.humedad}%
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Precipitación: {datosClimaticosActuales.precipitacion} mm/h
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-emerald-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-100 rounded-lg">
              <Wind className="w-6 h-6 text-emerald-600" />
            </div>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              En vivo
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Velocidad del Viento</h3>
          <p className="text-3xl font-bold text-gray-900">
            {datosClimaticosActuales.viento} km/h
          </p>
          <p className="text-sm text-gray-500 mt-2">Dirección: Noreste</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Gauge className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              En vivo
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Presión Atmosférica</h3>
          <p className="text-3xl font-bold text-gray-900">
            {datosClimaticosActuales.presion} hPa
          </p>
          <p className="text-sm text-gray-500 mt-2">Estable</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-cyan-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-cyan-100 rounded-lg">
              <Eye className="w-6 h-6 text-cyan-600" />
            </div>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              En vivo
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Visibilidad</h3>
          <p className="text-3xl font-bold text-gray-900">10 km</p>
          <p className="text-sm text-gray-500 mt-2">Excelente</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Thermometer className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-xs text-gray-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              En vivo
            </span>
          </div>
          <h3 className="text-gray-600 text-sm mb-1">Punto de Rocío</h3>
          <p className="text-3xl font-bold text-gray-900">12.3°C</p>
          <p className="text-sm text-gray-500 mt-2">Normal</p>
        </div>
      </div>

      {/* Gráficas de Tendencia en Tiempo Real */}
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="font-semibold text-gray-900 text-lg mb-2">
            Tendencias en Tiempo Real - Última Hora
          </h2>
          <p className="text-sm text-gray-600">
            Datos actualizados automáticamente cada 10 segundos
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Temperatura en Tiempo Real */}
          <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl shadow-lg p-6 border border-red-200">
            <div className="flex items-center gap-2 mb-4">
              <Thermometer className="w-5 h-5 text-red-600" />
              <h3 className="font-semibold text-gray-900">
                Temperatura
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={datosRealTime}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#fecaca" />
                <XAxis dataKey="tiempo" stroke="#991b1b" />
                <YAxis domain={[15, 25]} stroke="#991b1b" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '2px solid #ef4444',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="temperatura"
                  stroke="#ef4444"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#ef4444', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                  name="Temperatura (°C)"
                  fill="url(#colorTemp)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Humedad en Tiempo Real */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-6 border border-blue-200">
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900">
                Humedad Relativa
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={datosRealTime}>
                <defs>
                  <linearGradient id="colorHumedad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#bfdbfe" />
                <XAxis dataKey="tiempo" stroke="#1e40af" />
                <YAxis domain={[0, 100]} stroke="#1e40af" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '2px solid #3b82f6',
                    borderRadius: '8px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="humedad"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fill="url(#colorHumedad)"
                  name="Humedad (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Viento en Tiempo Real - Centrado abajo */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl shadow-lg p-6 border border-emerald-200">
            <div className="flex items-center gap-2 mb-4">
              <Wind className="w-5 h-5 text-emerald-600" />
              <h3 className="font-semibold text-gray-900">
                Velocidad del Viento
              </h3>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={datosRealTime}>
                <defs>
                  <linearGradient id="colorViento" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#a7f3d0" />
                <XAxis dataKey="tiempo" stroke="#047857" />
                <YAxis domain={[0, 20]} stroke="#047857" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '2px solid #10b981',
                    borderRadius: '8px'
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="viento"
                  stroke="#10b981"
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                  name="Viento (km/h)"
                  fill="url(#colorViento)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Información Adicional */}
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl shadow-lg p-6 border border-blue-200">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-600" />
          Conexión con Estaciones Meteorológicas
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Estación Norte</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <p className="text-xs text-gray-500">Activa - 5 sensores</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Estación Sur</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <p className="text-xs text-gray-500">Activa - 5 sensores</p>
          </div>
          <div className="bg-white rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Estación Este</span>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            </div>
            <p className="text-xs text-gray-500">Activa - 5 sensores</p>
          </div>
        </div>
        <p className="text-xs text-gray-600 mt-4">
          Datos actualizados cada 5 minutos desde OpenWeather y WeatherAPI
        </p>
      </div>
    </div>
  );
}