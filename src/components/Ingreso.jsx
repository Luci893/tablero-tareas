import { useContext, useState } from "react";
import { Link, Navigate, useLocation } from "react-router";
import { SessionContext } from "../context/sessionContext";
import { buscarUsuarioPorEmail } from "../api/usuariosApi";
import { Marca } from "./Navbar";

const Ingreso = () => {

    // TODO 1: sacar "user" y "login" del SessionContext
    const {user, login} = useContext(SessionContext)

    const location = useLocation(); // trae el mensaje que manda Registro
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function ingresarUsuario(e) {
        e.preventDefault();

        const { email, contrasena } = e.target.elements;

        setError("");
        setEnviando(true);

        try {
            // (OJO: esto es solo para aprender, en una app real lo valida el servidor)

            // TODO 2: buscar el usuario por email y guardarlo en "usuario"
            const {data} = await buscarUsuarioPorEmail(email.value)
            const usuario = data[0]
            console.log(usuario)

            // TODO 3: si no existe o la contraseña no coincide → error "Email o contraseña incorrectos",
            // setEnviando(false) y cortar
            if(!usuario || contrasena.value !== usuario.contrasena){
                setError("Email o contraseña incorrectos")
                setEnviando(false)
                return
            }

            // TODO 4: iniciar la sesión
            setEnviando(false)
            console.log('Llego')
            login(usuario)

        } catch {
            setError(
                "No se pudo conectar con el servidor. Revisá que json-server esté corriendo (npm run db)."
            );
            setEnviando(false);
        }
    }

    // TODO 5: si ya hay usuario logueado → <Navigate to="/proyectos" />
    if(user){
        return <Navigate to="/proyectos" />
    } 

    return (
        <main className="auth">
            <div className="auth-caja">
                <Marca />

                <div className="tarjeta">
                    <h1>Ingresar</h1>

                    <p className="texto-suave">
                        Organizá las tareas de tus proyectos en equipo.
                    </p>

                    {location.state?.mensaje && (
                        <div className="alerta alerta-exito">
                            {location.state.mensaje}
                        </div>
                    )}

                    {/* TODO 6: si hay error → <div className="alerta alerta-error">...</div> */}
                    {error && <div className="alerta alerta-error">{error}</div>}

                    <form onSubmit={ingresarUsuario}>
                        <div className="campo">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                className="input"
                                type="email"
                                name="email"
                                placeholder="nombre@gmail.com"
                                required
                            />
                        </div>

                        <div className="campo">
                            <label htmlFor="contrasena">Contraseña</label>
                            <input
                                id="contrasena"
                                className="input"
                                type="password"
                                name="contrasena"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primario"
                            style={{ width: "100%" }}
                            disabled={enviando}
                        >
                            {enviando ? "Ingresando..." : "Ingresar"}
                        </button>
                    </form>
                </div>

                <p className="auth-pie">
                    ¿No tenés cuenta? <Link to="/">Registrate</Link>
                </p>
            </div>
        </main>
    );
};

export default Ingreso;