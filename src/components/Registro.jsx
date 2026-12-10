import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { buscarUsuarioPorEmail, guardarUsuario } from "../api/usuariosApi";
// import { Marca } from "./Navbar";

const Registro = () => {
    const navigate = useNavigate();

    // Un error por campo, por ejemplo: { email: "Ese email ya está registrado" }
    const [errores, setErrores] = useState({});
    const [enviando, setEnviando] = useState(false);

    async function registrarUsuario(e) {
        e.preventDefault();

        const {
            nombreCompleto,
            email,
            contrasena,
            repetirContrasena
        } = e.target.elements;

        // TODO 1: si las contraseñas no coinciden → error en "repetirContrasena" y cortar
        if(contrasena.value !== repetirContrasena.value) {
            setErrores({ repetirContrasena: "La contraseña no coincide"})
            return
        }
        
        setEnviando(true);

        try {
            // TODO 2: buscar el email. Si ya existe → error en "email", setEnviando(false) y cortar
            const respuesta = await buscarUsuarioPorEmail(email.value)
            if(respuesta.data.length > 0){
                setErrores({ email: "Este email ya esta registrado" })
                setEnviando(false)
                return
            }

            // TODO 3: guardar el usuario (nombreCompleto, email, contrasena)
            const usuario = {nombreCompleto: nombreCompleto.value, email: email.value, contrasena: contrasena.value}
            await guardarUsuario(usuario)


            // TODO 4: ir a "/" mandando el mensaje "Cuenta creada. Ya podés ingresar."
            navigate("/ingreso", {state: {mensaje: "Cuenta creada. Ya podés ingresar."}})

        } catch {
            // TODO 5: error "general": no se pudo conectar con el servidor
            setErrores({general: "No se pudo conectar con el servidor"})
            setEnviando(false);
        }
    }

    return (
        <main className="auth">
            <div className="auth-caja">
                {/* <Marca /> */}

                <div className="tarjeta">
                    <h1>Crear cuenta</h1>
                    <p className="texto-suave">
                        Registrate para crear proyectos o sumarte a uno.
                    </p>

                    {/* TODO 6: si hay errores.general → <div className="alerta alerta-error">...</div> */}
                    {errores.general && <div className="alerta alerta-error">{errores.general}</div>}

                    <form onSubmit={registrarUsuario}>
                        <div className="campo">
                            <label htmlFor="nombreCompleto">Nombre y apellido</label>
                            <input
                                id="nombreCompleto"
                                className="input"
                                type="text"
                                name="nombreCompleto"
                                required
                            />
                        </div>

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

                            {/* TODO 7: si hay errores.email → <span className="error-campo">...</span> */}
                            {errores.email && <span className="error-campo">{errores.email}</span>}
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

                        <div className="campo">
                            <label htmlFor="repetirContrasena">Repetir contraseña</label>
                            <input
                                id="repetirContrasena"
                                className="input"
                                type="password"
                                name="repetirContrasena"
                                required
                            />

                            {/* TODO 8: igual que el TODO 7, con errores.repetirContrasena */}
                            {errores.repetirContrasena && <span className="error-campo">{errores.repetirContrasena}</span>}
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primario"
                            style={{ width: "100%" }}
                            disabled={enviando}
                        >
                            {/* TODO 9: "Creando cuenta..." mientras se envía; si no, "Crear cuenta" */}
                            {enviando ? "Creando cuenta..." : "Crear cuenta"}
                        </button>
                    </form>
                </div>

                <p className="auth-pie">
                    ¿Ya tenés cuenta? <Link to="/ingreso">Ingresá</Link>
                </p>
            </div>
        </main>
    );
};

export default Registro;