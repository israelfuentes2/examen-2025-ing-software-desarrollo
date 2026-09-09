import React, { useState } from "react";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [connection, setConnection] = useState(null);

  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    categoria: "",
    descripcion: "",
  });

  const [records, setRecords] = useState([
    {
      id: 1,
      nombre: "Registro de ejemplo",
      correo: "usuario@example.com",
      categoria: "General",
      descripcion: "Registro inicial del sistema",
    },
  ]);

  const [search, setSearch] = useState("");

  const login = (event) => {
    event.preventDefault();
    setLoggedIn(true);
    setActivePage("dashboard");
  };

  const logout = () => {
    setLoggedIn(false);
    setActivePage("dashboard");
    setConnection(null);
  };

  const checkConnection = async () => {
    setConnection("loading");

    try {
      const response = await fetch("http://localhost:3000/api/test");

      if (!response.ok) {
        throw new Error("Error en el servidor");
      }

      await response.json();
      setConnection("success");
    } catch (error) {
      setConnection("error");
    }
  };

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const registerRecord = (event) => {
    event.preventDefault();

    if (!form.nombre || !form.correo || !form.categoria) {
      alert("Por favor complete los campos obligatorios.");
      return;
    }

    const newRecord = {
      id: Date.now(),
      ...form,
    };

    setRecords([...records, newRecord]);

    setForm({
      nombre: "",
      correo: "",
      categoria: "",
      descripcion: "",
    });

    alert("Registro creado correctamente.");
    setActivePage("consultar");
  };

  const deleteRecord = (id) => {
    const confirmDelete = window.confirm(
      "¿Está seguro de eliminar este registro?"
    );

    if (confirmDelete) {
      setRecords(records.filter((record) => record.id !== id));
    }
  };

  const filteredRecords = records.filter((record) =>
    `${record.nombre} ${record.correo} ${record.categoria}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (!loggedIn) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="login-logo">
            <span>◆</span>
          </div>

          <h1>Sistema de Gestión</h1>

          <p className="login-description">
            Prototipo de interfaz gráfica
          </p>

          <form onSubmit={login}>
            <div className="form-group">
              <label htmlFor="usuario">Usuario</label>
              <input
                id="usuario"
                type="text"
                placeholder="Ingrese su usuario"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Contraseña</label>
              <input
                id="password"
                type="password"
                placeholder="Ingrese su contraseña"
                required
              />
            </div>

            <button className="primary-button login-button" type="submit">
              Iniciar sesión
            </button>
          </form>

          <p className="login-footer">
            Sistema desarrollado como prototipo académico
          </p>
        </div>
      </div>
    );
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <section className="page">
            <div className="page-header">
              <div>
                <h2>Panel principal</h2>
                <p>Bienvenido al sistema de gestión.</p>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">▣</div>
                <div>
                  <span>Total de registros</span>
                  <strong>{records.length}</strong>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">✓</div>
                <div>
                  <span>Estado del sistema</span>
                  <strong>Activo</strong>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-icon">●</div>
                <div>
                  <span>Usuario actual</span>
                  <strong>Administrador</strong>
                </div>
              </div>
            </div>

            <div className="content-card">
              <h3>Acciones rápidas</h3>

              <div className="quick-actions">
                <button
                  onClick={() => setActivePage("registrar")}
                  className="action-card"
                >
                  <span className="action-icon">＋</span>
                  <div>
                    <strong>Nuevo registro</strong>
                    <small>Crear un nuevo registro</small>
                  </div>
                </button>

                <button
                  onClick={() => setActivePage("consultar")}
                  className="action-card"
                >
                  <span className="action-icon">⌕</span>
                  <div>
                    <strong>Consultar registros</strong>
                    <small>Buscar información existente</small>
                  </div>
                </button>

                <button
                  onClick={() => setActivePage("conexion")}
                  className="action-card"
                >
                  <span className="action-icon">↔</span>
                  <div>
                    <strong>Comprobar conexión</strong>
                    <small>Verificar el backend</small>
                  </div>
                </button>
              </div>
            </div>
          </section>
        );

      case "consultar":
        return (
          <section className="page">
            <div className="page-header">
              <div>
                <h2>Consultar registros</h2>
                <p>Consulte y gestione la información almacenada.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => setActivePage("registrar")}
              >
                ＋ Nuevo registro
              </button>
            </div>

            <div className="content-card">
              <div className="search-container">
                <label htmlFor="search">Buscar registro</label>

                <input
                  id="search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar por nombre, correo o categoría..."
                />
              </div>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Nombre</th>
                      <th>Correo</th>
                      <th>Categoría</th>
                      <th>Descripción</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredRecords.length > 0 ? (
                      filteredRecords.map((record) => (
                        <tr key={record.id}>
                          <td>{record.id}</td>
                          <td>{record.nombre}</td>
                          <td>{record.correo}</td>
                          <td>
                            <span className="badge">
                              {record.categoria}
                            </span>
                          </td>
                          <td>{record.descripcion || "Sin descripción"}</td>
                          <td>
                            <button
                              className="danger-button"
                              onClick={() => deleteRecord(record.id)}
                            >
                              Eliminar
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="empty-state">
                          No se encontraron registros.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        );

      case "registrar":
        return (
          <section className="page">
            <div className="page-header">
              <div>
                <h2>Registrar información</h2>
                <p>Complete el formulario para crear un nuevo registro.</p>
              </div>
            </div>

            <div className="content-card form-card">
              <form onSubmit={registerRecord}>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="nombre">
                      Nombre <span>*</span>
                    </label>

                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Ingrese el nombre"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="correo">
                      Correo electrónico <span>*</span>
                    </label>

                    <input
                      id="correo"
                      name="correo"
                      type="email"
                      value={form.correo}
                      onChange={handleChange}
                      placeholder="ejemplo@correo.com"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="categoria">
                      Categoría <span>*</span>
                    </label>

                    <select
                      id="categoria"
                      name="categoria"
                      value={form.categoria}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Seleccione una categoría</option>
                      <option value="General">General</option>
                      <option value="Administrativo">Administrativo</option>
                      <option value="Técnico">Técnico</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="descripcion">Descripción</label>

                    <textarea
                      id="descripcion"
                      name="descripcion"
                      value={form.descripcion}
                      onChange={handleChange}
                      placeholder="Ingrese una descripción"
                      rows="5"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => setActivePage("dashboard")}
                  >
                    Cancelar
                  </button>

                  <button type="submit" className="primary-button">
                    Guardar registro
                  </button>
                </div>
              </form>
            </div>
          </section>
        );

      case "perfil":
        return (
          <section className="page">
            <div className="page-header">
              <div>
                <h2>Mi perfil</h2>
                <p>Información del usuario actual.</p>
              </div>
            </div>

            <div className="content-card profile-card">
              <div className="profile-avatar">A</div>

              <div className="profile-info">
                <h3>Administrador</h3>
                <p>Usuario principal del sistema</p>

                <div className="profile-data">
                  <div>
                    <span>Usuario</span>
                    <strong>admin</strong>
                  </div>

                  <div>
                    <span>Correo</span>
                    <strong>admin@sistema.com</strong>
                  </div>

                  <div>
                    <span>Rol</span>
                    <strong>Administrador</strong>
                  </div>

                  <div>
                    <span>Estado</span>
                    <strong className="status-active">Activo</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case "conexion":
        return (
          <section className="page">
            <div className="page-header">
              <div>
                <h2>Conexión del sistema</h2>
                <p>Compruebe la comunicación con el backend.</p>
              </div>
            </div>

            <div className="content-card connection-card">
              <div className="connection-icon">↔</div>

              <h3>Estado de conexión</h3>

              {connection === null && (
                <p>
                  Presione el botón para comprobar la conexión entre el
                  frontend y el backend.
                </p>
              )}

              {connection === "loading" && (
                <div className="connection-message">
                  <span>Comprobando conexión...</span>
                </div>
              )}

              {connection === "success" && (
                <div className="connection-message success">
                  <strong>✓ Conexión exitosa</strong>
                  <span>
                    El frontend se comunicó correctamente con el backend y
                    PostgreSQL.
                  </span>
                </div>
              )}

              {connection === "error" && (
                <div className="connection-message error">
                  <strong>✕ No se pudo establecer la conexión</strong>
                  <span>
                    Verifique que el backend y PostgreSQL estén ejecutándose.
                  </span>
                </div>
              )}

              <button
                className="primary-button"
                onClick={checkConnection}
                disabled={connection === "loading"}
              >
                Comprobar conexión
              </button>
            </div>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">◆</div>

          <div>
            <strong>Sistema</strong>
            <span>Gestión</span>
          </div>
        </div>

        <nav className="navigation" aria-label="Navegación principal">
          <p className="nav-title">MENÚ PRINCIPAL</p>

          <button
            className={`nav-item ${
              activePage === "dashboard" ? "active" : ""
            }`}
            onClick={() => setActivePage("dashboard")}
            aria-current={activePage === "dashboard" ? "page" : undefined}
          >
            <span>⌂</span>
            Inicio
          </button>

          <button
            className={`nav-item ${
              activePage === "consultar" ? "active" : ""
            }`}
            onClick={() => setActivePage("consultar")}
          >
            <span>⌕</span>
            Consultar
          </button>

          <button
            className={`nav-item ${
              activePage === "registrar" ? "active" : ""
            }`}
            onClick={() => setActivePage("registrar")}
          >
            <span>＋</span>
            Registrar
          </button>

          <p className="nav-title">SISTEMA</p>

          <button
            className={`nav-item ${
              activePage === "conexion" ? "active" : ""
            }`}
            onClick={() => setActivePage("conexion")}
          >
            <span>↔</span>
            Conexión
          </button>

          <button
            className={`nav-item ${
              activePage === "perfil" ? "active" : ""
            }`}
            onClick={() => setActivePage("perfil")}
          >
            <span>♙</span>
            Mi perfil
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-mini">
            <div className="mini-avatar">A</div>

            <div>
              <strong>Administrador</strong>
              <span>Sesión activa</span>
            </div>
          </div>

          <button className="logout-button" onClick={logout}>
            <span>↪</span>
            Cerrar sesión
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Sistema / </span>
            <strong>
              {activePage === "dashboard" && "Inicio"}
              {activePage === "consultar" && "Consultar registros"}
              {activePage === "registrar" && "Registrar información"}
              {activePage === "perfil" && "Mi perfil"}
              {activePage === "conexion" && "Conexión"}
            </strong>
          </div>

          <div className="topbar-user">
            <span className="online-dot"></span>
            Administrador
          </div>
        </header>

        {renderPage()}

        <footer className="footer">
          <span>Sistema de Gestión</span>
          <span>Prototipo académico • 2026</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
