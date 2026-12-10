import { useContext, useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { SessionContext } from "../context/sessionContext";
import { traerProyectos, guardarProyecto } from "../api/proyectosApi";
import { traerUsuarios } from "../api/usuariosApi";
import Navbar from "./Navbar";
import { Avatares } from "./Avatar";
import Modal from "./Modal";

const Proyectos = () => {
    const { user } = useContext(SessionContext);

    const [proyectos, setProyectos] = useState([]);
    const [usuarios, setUsuarios] = useState([]); // para mostrar los avatares de los integrantes
    const [cargando, setCargando] = useState(true);
    const [creando, setCreando] = useState(false);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!user) return;

        traerProyectos()
            .then(({ data }) => {
                console.log(data) 
                setProyectos(data.filter(p => p.miembros?.includes(user.id))) })
            .catch((error) => {
                console.log(error)
                // .catch → error "No se pudieron cargar los proyectos. Revisá que json-server esté corriendo (npm run db)."
                setError("No se pudieron cargar los proyectos. Revisá que json-server esté corriendo (npm run db).")
            })
            .finally(() => {
                // .finally → ya no está cargando
                setCargando(false)
            })

        traerUsuarios()
            .then(({data: usuarios}) => {
                setUsuarios(usuarios)
                console.log("usuarios:", usuarios)
            })
            .catch((e) => {
                console.log("Error al cargar usuarios", e)
            })

    }, [user]);

    // Si no hay usuario logueado, lo mandamos al Ingreso
    if (!user) return <Navigate to="/ingreso" />;

    async function crearProyecto(e) {
        e.preventDefault()
        const nombre = e.target.elements.nombre.value.trim()
        if (!nombre) return
        setEnviando(true)

        try {
            // TODO 1: guardar el proyecto. El creador es el primer integrante:
            // { nombre, usuarioId: ..., miembros: [...] }
            const proyecto = {nombre: nombre, usuarioId: user.id, miembros: [user.id]}
            const {data: idProyecto} = await guardarProyecto(proyecto)

            // TODO 2: ir al tablero del proyecto nuevo (usá el id que devuelve json-server)
            return <Navigate to={`/proyectos/${idProyecto}`} />
        } catch {
            setError("No se pudo crear el proyecto. Intentá de nuevo.")
            setEnviando(false)
            setCreando(false)
        }
}

    function textoCreador(proyecto) {
        if(proyecto.usuarioId == user.id){
            return "Creado por vos"}
            
        const creador = usuarios.find((u) => u.id == proyecto.usuarioId)
        return creador ? `Creado por ${creador.nombreCompleto}` : ""
         
    }

    return (
        <>
            <Navbar />

            <main className="pagina">
                <div className="pagina-header">
                    <div>
                        <h1>Mis proyectos</h1>
                        <p className="texto-suave">
                            Proyectos en los que sos integrante
                        </p>
                    </div>
                    
                    {/* TODO 3: botón "+ Nuevo proyecto" (className="btn btn-primario") que abra el modal */}
                    <button className="btn btn-primario" onClick={() => setCreando(true)}>+ Nuevo proyecto</button>
                </div>

                {error && (
                    <div className="alerta alerta-error" role="alert">
                        {error}
                    </div>
                )}

                {cargando && <p className="texto-suave">Cargando proyectos...</p>}

                {/* TODO 5: si NO está cargando, NO hay error y NO hay proyectos: */}
                { !cargando && !error && proyectos.length == 0 &&
                    <div className="vacio">
                        <h2>Todavía no tenés proyectos</h2>
                        <p>
                            Creá un proyecto para empezar a organizar tareas, o pedile a alguien que te sume con tu email.
                        </p>
                        {/* TODO 4: botón "Crear mi primer proyecto" que también abra el modal */}
                        <button className="btn btn-secundario" onClick={() => setCreando(true)}>Crear mi primer proyecto</button>
                    </div> 
                }

                <div className="grilla-proyectos">
                    {/* TODO 6: por cada proyecto: */}
                    {proyectos.map((p) => ( 
                        <Link key={p.id} to={`/proyectos/${p.id}`} className="proyecto-card">
                            <h2>{p.nombre}</h2>
                            <p className="texto-suave">{textoCreador(p)}</p>
                            <div className="proyecto-card-pie">
                                <Avatares usuarios={usuarios.filter((u) => p.miembros.includes(u.id))} />
                                <span className="texto-suave">{p.miembros.length} {p.miembros.length === 1 ? 'integrante' : 'integrantes'}</span>
                            </div>
                        </Link>
                    ))
                    }
                </div>
            </main>
            {/* Al final, después de </main> */}

            {/* TODO 5: si "creando" es true, mostrar: */}
            {creando && <Modal titulo="Nuevo proyecto" onCerrar={() => setCreando(false)}>
                <form onSubmit={crearProyecto}>
                    <div className="campo">
                        <label htmlFor="nombre-proyecto">Nombre del proyecto</label>
                        <input
                            id="nombre-proyecto"
                            className="input"
                            name="nombre"
                            placeholder="Ej: Trabajo práctico final"
                            autoFocus
                            required
                        />
                    </div>

                    <div className="acciones">
                        <button
                            type="button"
                            className="btn btn-secundario"
                            onClick={() => setCreando(false)}
                        >
                            Cancelar
                        </button>

                        <button
                            type="submit"
                            className="btn btn-primario"
                            disabled={enviando}
                        >
                            {enviando ? "Creando..." : "Crear proyecto"}
                        </button>
                    </div>
                </form>
            </Modal>}
        </>
    );
};

export default Proyectos;