import { Users, Plus, Mail, Phone, MapPin, Shield, Edit, Trash2 } from "lucide-react";
import { useState } from "react";

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  rol: "administrador" | "operador" | "consultor";
  zona: string;
  activo: boolean;
  fechaRegistro: string;
}

const usuariosIniciales: Usuario[] = [
  {
    id: "1",
    nombre: "Juan Pérez",
    email: "juan.perez@agroclima.com",
    telefono: "+52 55 1234 5678",
    rol: "administrador",
    zona: "Norte",
    activo: true,
    fechaRegistro: "2025-01-15",
  },
  {
    id: "2",
    nombre: "María González",
    email: "maria.gonzalez@agroclima.com",
    telefono: "+52 55 8765 4321",
    rol: "operador",
    zona: "Sur",
    activo: true,
    fechaRegistro: "2025-02-10",
  },
  {
    id: "3",
    nombre: "Carlos Ramírez",
    email: "carlos.ramirez@agroclima.com",
    telefono: "+52 55 2468 1357",
    rol: "consultor",
    zona: "Este",
    activo: true,
    fechaRegistro: "2025-03-01",
  },
  {
    id: "4",
    nombre: "Ana Martínez",
    email: "ana.martinez@agroclima.com",
    telefono: "+52 55 1357 2468",
    rol: "operador",
    zona: "Oeste",
    activo: false,
    fechaRegistro: "2025-01-20",
  },
];

const rolColors = {
  administrador: "bg-purple-100 text-purple-800",
  operador: "bg-blue-100 text-blue-800",
  consultor: "bg-green-100 text-green-800",
};

export function GestionUsuarios() {
  const [usuarios, setUsuarios] = useState<Usuario[]>(usuariosIniciales);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [usuarioEditando, setUsuarioEditando] = useState<string | null>(null);
  const [filtroRol, setFiltroRol] = useState<string | null>(null);
  const [formulario, setFormulario] = useState({
    nombre: "",
    email: "",
    telefono: "",
    rol: "operador" as "administrador" | "operador" | "consultor",
    zona: "",
    activo: true,
  });

  const limpiarFormulario = () => {
    setFormulario({
      nombre: "",
      email: "",
      telefono: "",
      rol: "operador",
      zona: "",
      activo: true,
    });
    setUsuarioEditando(null);
    setMostrarFormulario(false);
  };

  const agregarUsuario = () => {
    if (formulario.nombre && formulario.email && formulario.telefono && formulario.zona) {
      const nuevoUsuario: Usuario = {
        id: Date.now().toString(),
        ...formulario,
        fechaRegistro: new Date().toISOString().split("T")[0],
      };
      setUsuarios([...usuarios, nuevoUsuario]);
      limpiarFormulario();
    }
  };

  const editarUsuario = (id: string) => {
    const usuario = usuarios.find((u) => u.id === id);
    if (usuario) {
      setFormulario({
        nombre: usuario.nombre,
        email: usuario.email,
        telefono: usuario.telefono,
        rol: usuario.rol,
        zona: usuario.zona,
        activo: usuario.activo,
      });
      setUsuarioEditando(id);
      setMostrarFormulario(true);
    }
  };

  const guardarEdicion = () => {
    if (usuarioEditando) {
      setUsuarios(
        usuarios.map((u) =>
          u.id === usuarioEditando ? { ...u, ...formulario } : u
        )
      );
      limpiarFormulario();
    }
  };

  const eliminarUsuario = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este usuario?")) {
      setUsuarios(usuarios.filter((u) => u.id !== id));
    }
  };

  const toggleEstadoUsuario = (id: string) => {
    setUsuarios(
      usuarios.map((u) => (u.id === id ? { ...u, activo: !u.activo } : u))
    );
  };

  const usuariosFiltrados = filtroRol
    ? usuarios.filter((u) => u.rol === filtroRol)
    : usuarios;

  const usuariosActivos = usuarios.filter((u) => u.activo).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-bold text-gray-900">Gestión de Usuarios</h1>
          <p className="text-gray-600">
            Administra los usuarios del sistema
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
          Agregar Usuario
        </button>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">{usuarios.length}</p>
          <p className="text-sm text-blue-100 mt-1">Total de Usuarios</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">{usuariosActivos}</p>
          <p className="text-sm text-green-100 mt-1">Usuarios Activos</p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <Shield className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">
            {usuarios.filter((u) => u.rol === "administrador").length}
          </p>
          <p className="text-sm text-purple-100 mt-1">Administradores</p>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <MapPin className="w-8 h-8 opacity-80" />
          </div>
          <p className="text-3xl font-bold">
            {new Set(usuarios.map((u) => u.zona)).size}
          </p>
          <p className="text-sm text-orange-100 mt-1">Zonas Cubiertas</p>
        </div>
      </div>

      {/* Formulario */}
      {mostrarFormulario && (
        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-green-200">
          <h2 className="font-semibold text-gray-900 mb-4">
            {usuarioEditando ? "Editar Usuario" : "Agregar Nuevo Usuario"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre Completo *
              </label>
              <input
                type="text"
                value={formulario.nombre}
                onChange={(e) =>
                  setFormulario({ ...formulario, nombre: e.target.value })
                }
                placeholder="Ej: Juan Pérez"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                value={formulario.email}
                onChange={(e) =>
                  setFormulario({ ...formulario, email: e.target.value })
                }
                placeholder="ejemplo@correo.com"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Teléfono *
              </label>
              <input
                type="tel"
                value={formulario.telefono}
                onChange={(e) =>
                  setFormulario({ ...formulario, telefono: e.target.value })
                }
                placeholder="+52 55 1234 5678"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Zona Asignada *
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

            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rol del Usuario *
              </label>
              <div className="flex flex-wrap gap-3">
                {[
                  { value: "administrador", label: "Administrador" },
                  { value: "operador", label: "Operador" },
                  { value: "consultor", label: "Consultor" },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() =>
                      setFormulario({
                        ...formulario,
                        rol: option.value as any,
                      })
                    }
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      formulario.rol === option.value
                        ? "bg-green-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                <strong>Administrador:</strong> Acceso completo al sistema •{" "}
                <strong>Operador:</strong> Gestión de cultivos y alertas •{" "}
                <strong>Consultor:</strong> Solo visualización
              </p>
            </div>

            {usuarioEditando && (
              <div className="md:col-span-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="activo"
                  checked={formulario.activo}
                  onChange={(e) =>
                    setFormulario({ ...formulario, activo: e.target.checked })
                  }
                  className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                />
                <label htmlFor="activo" className="text-sm text-gray-700">
                  Usuario activo
                </label>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-2 mt-6">
            {usuarioEditando ? (
              <button
                onClick={guardarEdicion}
                className="w-full sm:w-auto px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                Guardar Cambios
              </button>
            ) : (
              <button
                onClick={agregarUsuario}
                className="w-full sm:w-auto px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-medium"
              >
                Agregar Usuario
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

      {/* Filtros */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Filtrar por Rol</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFiltroRol(null)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filtroRol === null
                ? "bg-green-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Todos ({usuarios.length})
          </button>
          {["administrador", "operador", "consultor"].map((rol) => (
            <button
              key={rol}
              onClick={() => setFiltroRol(rol)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filtroRol === rol
                  ? "bg-green-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {rol.charAt(0).toUpperCase() + rol.slice(1)} (
              {usuarios.filter((u) => u.rol === rol).length})
            </button>
          ))}
        </div>
      </div>

      {/* Listado de Usuarios */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="font-semibold text-gray-900 mb-4">
          Usuarios Registrados ({usuariosFiltrados.length})
        </h2>
        <div className="space-y-3 md:hidden">
          {usuariosFiltrados.map((usuario) => (
            <div key={usuario.id} className="rounded-lg border border-gray-200 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-gray-900">{usuario.nombre}</p>
                  <p className="text-xs text-gray-500">
                    Desde {new Date(usuario.fechaRegistro).toLocaleDateString()}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    rolColors[usuario.rol]
                  }`}
                >
                  {usuario.rol.charAt(0).toUpperCase() + usuario.rol.slice(1)}
                </span>
              </div>

              <div className="mt-3 space-y-1 text-sm text-gray-700">
                <p className="flex items-center gap-2">
                  <Mail className="w-3 h-3" />
                  {usuario.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  {usuario.telefono}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {usuario.zona}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  onClick={() => toggleEstadoUsuario(usuario.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    usuario.activo
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {usuario.activo ? "Activo" : "Inactivo"}
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => editarUsuario(usuario.id)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => eliminarUsuario(usuario.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="hidden md:block overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Usuario
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Contacto
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Rol
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Zona
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Estado
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {usuariosFiltrados.map((usuario) => (
                <tr key={usuario.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div>
                      <p className="font-medium text-gray-900">
                        {usuario.nombre}
                      </p>
                      <p className="text-xs text-gray-500">
                        Desde {new Date(usuario.fechaRegistro).toLocaleDateString()}
                      </p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Mail className="w-3 h-3" />
                        {usuario.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Phone className="w-3 h-3" />
                        {usuario.telefono}
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        rolColors[usuario.rol]
                      }`}
                    >
                      {usuario.rol.charAt(0).toUpperCase() +
                        usuario.rol.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <MapPin className="w-4 h-4" />
                      {usuario.zona}
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <button
                      onClick={() => toggleEstadoUsuario(usuario.id)}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        usuario.activo
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {usuario.activo ? "Activo" : "Inactivo"}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => editarUsuario(usuario.id)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => eliminarUsuario(usuario.id)}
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

      {/* Información de Permisos */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl shadow-lg p-6 border border-purple-200">
        <h3 className="font-semibold text-gray-900 mb-3">
          Permisos por Rol
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-purple-800 mb-2">Administrador</h4>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>✓ Gestión completa de usuarios</li>
              <li>✓ Configuración de alertas</li>
              <li>✓ Gestión de cultivos</li>
              <li>✓ Acceso a todos los módulos</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-2">Operador</h4>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>✓ Registro de cultivos</li>
              <li>✓ Configuración de alertas</li>
              <li>✓ Visualización de datos</li>
              <li>✗ No gestiona usuarios</li>
            </ul>
          </div>

          <div className="bg-white rounded-lg p-4">
            <h4 className="font-medium text-green-800 mb-2">Consultor</h4>
            <ul className="space-y-1 text-xs text-gray-700">
              <li>✓ Visualización de datos</li>
              <li>✓ Consulta de pronósticos</li>
              <li>✓ Acceso a recomendaciones</li>
              <li>✗ No edita información</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
