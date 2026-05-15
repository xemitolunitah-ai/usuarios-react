import { useState } from "react";
import "./App.css";

function App() {

  // =========================
  // FORMULARIO REGISTRO
  // =========================
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // =========================
  // LOGIN
  // =========================
  const [loginUsuario, setLoginUsuario] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // =========================
  // USUARIO LOGUEADO
  // =========================
  const [usuarioLogueado, setUsuarioLogueado] = useState(null);

  // =========================
  // CONTROL UI
  // =========================
  const [mostrarRegistro, setMostrarRegistro] = useState(false);

  // =========================
  // REGISTER
  // =========================
  const guardarUsuario = async () => {

    try {

      const res = await fetch(
        "http://localhost:3000/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            nombre,
            apellido,
            telefono,
            email,
            password
          })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Error al registrar");
        return;
      }

      alert("Usuario registrado correctamente ✅");

      limpiar();

      setMostrarRegistro(false);

    } catch (error) {

      console.log(error);

      alert("Error servidor");
    }
  };

  // =========================
  // LOGIN JWT
  // =========================
  const login = async () => {

    try {

      const res = await fetch(
        "http://localhost:3000/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: loginUsuario,
            password: loginPassword
          })
        }
      );

      const data = await res.json();

      // 🔥 MOSTRAR JWT
   

      if (data.token) {

        // guardar token
        localStorage.setItem("token", data.token);

        // guardar usuario
        setUsuarioLogueado(data.user);
        obtenerDashboard();

      } else {

        alert(data.message);
      }

    } catch (error) {

      console.log(error);

      alert("Error servidor");
    }
  };

  const obtenerDashboard = async () => {

  const token = localStorage.getItem("token");

  const res = await fetch(
    "http://localhost:3000/dashboard",
    {
      headers: {
        Authorization: "Bearer " + token
      }
    }
  );

  const data = await res.json();

  console.log("DASHBOARD:");
  console.log(data);
};
  // =========================
  // LOGOUT
  // =========================
  const logout = () => {

    localStorage.removeItem("token");

    setUsuarioLogueado(null);
  };

  // =========================
  // LIMPIAR
  // =========================
  const limpiar = () => {

    setNombre("");
    setApellido("");
    setTelefono("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="contenedor">

      <h1>Sistema de Usuarios</h1>

      {/* ========================= */}
      {/* LOGIN */}
      {/* ========================= */}
      {!usuarioLogueado && !mostrarRegistro && (

        <div className="formulario">

          <h2>Login</h2>

          <input
            type="email"
            placeholder="Email"
            value={loginUsuario}
            onChange={(e) => setLoginUsuario(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />

          <button onClick={login}>
            Entrar
          </button>

          <button onClick={() => setMostrarRegistro(true)}>
            Registrar
          </button>

        </div>
      )}

      {/* ========================= */}
      {/* REGISTRO */}
      {/* ========================= */}
      {mostrarRegistro && (

        <div className="formulario">

          <h2>Registrar Usuario</h2>

          <input
            placeholder="Nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />

          <input
            placeholder="Apellido"
            value={apellido}
            onChange={(e) => setApellido(e.target.value)}
          />

          <input
            placeholder="Teléfono"
            value={telefono}
            onChange={(e) => {

              let value = e.target.value;

              // solo números
              value = value.replace(/\D/g, "");

              // máximo 9 dígitos
              value = value.slice(0, 9);

              setTelefono(value);
            }}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={guardarUsuario}>
            Guardar
          </button>

          <button onClick={() => setMostrarRegistro(false)}>
            Volver
          </button>

        </div>
      )}

      {/* ========================= */}
      {/* DASHBOARD */}
      {/* ========================= */}
      {usuarioLogueado && (

        <div className="dashboard">

          <h2>
            Bienvenido {usuarioLogueado.nombre}
          </h2>

          <button onClick={logout}>
            Logout
          </button>

          <h3>Dashboard Principal</h3>

          <p>
            Bienvenido al sistema✅
          </p>


        </div>
      )}

    </div>
  );
}

export default App;