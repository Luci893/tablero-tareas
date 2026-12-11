import { useContext, useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router";
import { SessionContext } from "../context/sessionContext";

import Navbar from "./Navbar";
import { Avatares } from "./Avatar";
import Columna from "./Columna";
import { actualizarProyecto, traerProyectoPorId } from "../api/proyectosApi";
import { actualizarCategoria, borrarCategoria, guardarCategoria, traerCategorias } from "../api/categoriasApi";
import { buscarUsuarioPorEmail, traerUsuarios } from "../api/usuariosApi";
import { actualizarTarea, borrarTarea, guardarTarea, traerTareas } from "../api/tareasApi";
import FormRapido from "./FormRapido";
import EditarCategoria from "./EditarCategoria";
import TareaDetalle from "./TareaDetalle"
import Integrantes from "./Integrantes";

// Un color por posición de la categoría (máximo 4 categorías)
const COLORES_CATEGORIA = ["#4c56c9", "#e8a317", "#12a37f", "#d6336c"];
const ERROR_AL_GUARDAR = "No se pudo guardar el cambio. Revisá que json-server esté corriendo."

// Página simple para los casos en que no se puede mostrar el tablero
const PaginaMensaje = ({ titulo, texto }) => (
    <>
        <Navbar />
        <main className="pagina">
            <div className="vacio">
                <h2>{titulo}</h2>
                <p>{texto}</p>
                <Link className="btn btn-primario" to="/proyectos">Volver a mis proyectos</Link>
            </div>
        </main>
    </>
);

const Tablero = () => {
    const { user } = useContext(SessionContext);
    const { id } = useParams();

    const proyectoId = Number(id) /* TODO 1: el id de la URL, convertido a número */

    // El Tablero guarda todo el estado. Los hijos reciben datos y funciones por props
    const [proyecto, setProyecto] = useState(null)
    const [categorias, setCategorias] = useState([])
    const [tareas, setTareas] = useState([])
    const [tareaAbiertaId, setTareaAbiertaId] = useState(null)
    const [usuarios, setUsuarios] = useState([])
    const [noEncontrado, setNoEncontrado] = useState(false)
    const [categoriaEditandoId, setCategoriaEditandoId] = useState(null)
    const [verIntegrantes, setVerIntegrantes] = useState(false);
    const [aviso, setAviso] = useState("") // mensaje de error arriba del tablero


    useEffect(() => {
        // TODO 2: traer el proyecto. Si falla (.catch) → noEncontrado en true
        traerProyectoPorId(proyectoId)
            .then((res) => {
                setProyecto(res.data)
            })
            .catch(() => {
                setNoEncontrado(true)
            })

        // TODO 3: traer categorías, tareas y usuarios, cada uno a su estado
        traerCategorias(proyectoId).then((res) => {
            setCategorias(res.data)
        })
        traerTareas(proyectoId).then((res) => {
            setTareas(res.data)
        })
        traerUsuarios().then((res) => {
            setUsuarios(res.data)
        })
        
    }, [proyectoId]);

    async function crearCategoria(nombre) {
        try {
            // TODO 1: guardar { nombre, proyectoId, asignados: [] }
            const nuevaCategoria = {nombre: nombre, proyectoId: proyectoId, asignados: []}
            const res = await guardarCategoria(nuevaCategoria)

            // TODO 2: agregar al estado la categoría que devolvió json-server
            setCategorias([...categorias, res.data])
            return true
        } catch {
            setAviso(ERROR_AL_GUARDAR)
            return false
        }
    }

    // Cambiar el nombre ({ nombre }) o los responsables ({ asignados }) de una categoría
    async function editarCategoria(categoriaId, cambios) {
      try {
        // TODO 4: actualizar la categoría en la API con "cambios"
        const {data} = await actualizarCategoria(categoriaId, cambios)
        // TODO 5: reemplazarla en el estado por la que devolvió json-server
        setCategorias(categorias.map((categoria) => categoria.id === categoriaId ? data : categoria))
        return true
      } catch {
        setAviso(ERROR_AL_GUARDAR)
      }
    }

    async function eliminarCategoria(categoriaId) {
        try {
            const tareasCategoria = tareas.filter((tarea) => tarea.categoriaId === categoriaId)

            for(const tarea of tareasCategoria) {
                await borrarTarea(tarea.id)
            }
            await borrarCategoria(categoriaId)

            // Sacar las tareas borradas del estado de tareas
            setTareas(tareas.filter((tarea) => tarea.categoriaId !== categoriaId))
            // Sacar categoría del estado
            setCategorias(categorias.filter((categoria) => categoria.id !== categoriaId))
            
            setCategoriaEditandoId(null)
            
        } catch (error) {
            setAviso(ERROR_AL_GUARDAR)
        }
    }

    async function crearTarea(titulo, categoriaId) {
        const nuevaTarea = {
              // TODO 3: titulo, descripcion vacía, proyectoId, categoriaId, asignados y comentarios vacíos
              titulo: titulo,
              descripcion: "",
              proyectoId: proyectoId,
              categoriaId: categoriaId,
              asignados: [],
              comentarios: []
        }

        try {
            // TODO 4: guardarla y agregarla al estado
            const res = await guardarTarea(nuevaTarea)
            setTareas([...tareas, res.data])
            return true
        } catch {
            setAviso(ERROR_AL_GUARDAR);
            return false
        }
    }

    // Sirve para cualquier cambio de una tarea: moverla ({ categoriaId }), la descripción,
    // los asignados o los comentarios
    async function editarTarea(tareaId, cambios) {
        // TODO 7: igual que editarCategoria, pero con tareas
        try {
            const {data} = await actualizarTarea(tareaId, cambios)
            setTareas(tareas.map((tarea) => tarea.id === tareaId ? data : tarea))
            return true
        } catch {
          setAviso(ERROR_AL_GUARDAR);
          return false
        }
    }
    
    const tareaAbierta = tareas.find((tarea) => tarea.id === tareaAbiertaId) /* TODO 8: la tarea cuyo id es tareaAbiertaId */

    async function eliminarTarea(tareaId) {
        try {
            await borrarTarea(tareaId)
            setTareas(tareas.filter((tarea) => tarea.id !== tareaId))

        } catch {
            setAviso(ERROR_AL_GUARDAR)
        }
    }

    // Devuelve un texto con el error, o "" si salió bien
    async function agregarIntegrante(email) {
      try {
        // TODO 1: buscar el usuario por email
        const {data} = await buscarUsuarioPorEmail(email)
        const usuario = data[0]

        // TODO 2: si no existe → return "No hay ningún usuario registrado con ese email."
        if(!usuario) {
            return "No hay ningún usuario registrado con ese email."
        }
        // TODO 3: si ya es integrante → return `${usuario.nombreCompleto} ya es integrante del proyecto.`
        if(proyecto.miembros.includes(usuario.id)) {
            return `${usuario.nombreCompleto} ya es integrante del proyecto.`
        }
        // TODO 4: actualizar el proyecto con miembros = los de antes + el id nuevo,
        // y guardar en el estado el proyecto que devolvió json-server
        const respuesta = await actualizarProyecto(proyecto.id, { miembros: [...proyecto.miembros, usuario.id] })
        setProyecto(respuesta.data)
    
        // Si se registró después de abrir el tablero, todavía no está en la lista de usuarios
        if (!usuarios.some((u) => u.id === usuario.id)) {
          setUsuarios([...usuarios, usuario]);
        }
    
        return "";
      } catch (error) {
        console.log("ERROR:", error)
        return "No se pudo conectar con el servidor. Intentá de nuevo.";
      }
    }

    async function quitarIntegrante(usuarioId) {
        if(usuarioId === proyecto.usuarioId) return 

        try {
            // Quitar integrante del proyecto
            const respuesta = await actualizarProyecto(proyecto.id, {
                miembros: proyecto.miembros.filter((id) => id !== usuarioId)})
            setProyecto(respuesta.data)

            // Quitar integrante de las tareas en donde estaba asignado
            const tareasNuevas = []
            for(const tarea of tareas) {
                if(tarea.asignados.includes(usuarioId)) {
                    const { data } = await actualizarTarea(tarea.id, {
                        asignados: tarea.asignados.filter((id) => id !== usuarioId)
                    })
                    tareasNuevas.push(data)
                } else {
                    tareasNuevas.push(tarea)
                }
            }
            setTareas(tareasNuevas)

            // Quitar integrante de las categorias en donde esta asignado
            const categoriasNuevas = []
            for(const categoria of categorias) {
                if(categoria.asignados?.includes(usuarioId)) {
                    const { data } = await actualizarCategoria(categoria.id, {
                        asignados: categoria.asignados.filter((id) => id !== usuarioId)
                    })
                    categoriasNuevas.push(data)
                } else {
                    categoriasNuevas.push(categoria)
                }
            }
            setCategorias(categoriasNuevas)

        } catch {
            setAviso(ERROR_AL_GUARDAR)
        }
    }

    // Los "if" que cortan antes de dibujar, EN ESTE ORDEN:
    // 1. no hay usuario → <Navigate to="/" />
    if(!user) return <Navigate to="/" />
    // 2. noEncontrado → <PaginaMensaje titulo="No encontramos este proyecto" texto="Puede que no exista o que json-server no esté corriendo." />
    if(noEncontrado) return <PaginaMensaje titulo="No encontramos este proyecto" texto="Puede que no exista o que json-server no esté corriendo." />
    // 3. todavía no hay proyecto → <><Navbar /><p className="pagina texto-suave">Cargando tablero...</p></>
    if(!proyecto) return <><Navbar /><p className="pagina texto-suave">Cargando tablero...</p></>
    // 4. no soy integrante → <PaginaMensaje titulo="No sos integrante de este proyecto" texto="Pedile a un integrante que te agregue con tu email." />
    const integrante = proyecto.miembros.some((m) => m === user.id)
    if(!integrante) return <PaginaMensaje titulo="No sos integrante de este proyecto" texto="Pedile a un integrante que te agregue con tu email." /> 

    // Solo los integrantes del proyecto se pueden asignar a tareas y categorías
    const miembros = usuarios.filter((usuario) => 
        /*  Los usuarios cuyo id está en proyecto.miembros */
        proyecto.miembros.includes(usuario.id)
    )
    /* TODO 5: los usuarios que NO están en proyecto.miembros */
    const noMiembros = usuarios.filter((usuario) => !proyecto.miembros.includes(usuario.id))

    const categoriaEditando = categorias.find((categoria) => categoria.id === categoriaEditandoId) /* TODO 6: la categoría cuyo id es categoriaEditandoId */;

    return (
        <>
            <Navbar />

            <main className="tablero-pagina">
                <div className="tablero-header">
                    <nav className="migas" aria-label="Ubicación">
                        <Link to="/proyectos">Mis proyectos</Link> / <span aria-current="page">{proyecto.nombre}</span>
                    </nav>

                    <div className="tablero-titulo">
                        <h1>{proyecto.nombre}</h1>
                        <button className="btn btn-secundario" onClick={() => setVerIntegrantes(true)}>
                            <Avatares usuarios={miembros} chico />
                            Integrantes ({proyecto.miembros.length})
                        </button>
                    </div>

                    {/* En "tablero-header", después de "tablero-titulo" */}
                    {categorias.length === 0 && (
                      <p className="texto-suave">
                        Empezá creando las categorías del tablero, por ejemplo: Pendiente, En progreso y
                        Completada.
                      </p>
                    )}

                    {/* Si hay aviso → <div className="alerta alerta-error" role="alert">
                        con el texto y un botón ✕ (className="btn-icono") que lo borre */}
                    {aviso.length > 0 && (
                        <div className="alerta alerta-error" role="alert">
                            <p>{aviso}</p>
                            <button className="btn-icono" onClick={() => setAviso("")}>✕</button>
                        </div>
                    )}

                </div>

                <div className="tablero">
                    {/* Por cada categoría, una columna PROVISORIA:
                    COLOR = COLORES_CATEGORIA en la posición (índice) de la categoría */}
                    {categorias.map((categoria, indice) => (  
                        <Columna 
                            key={categoria.id} 
                            categoria={categoria} 
                            color={COLORES_CATEGORIA[indice % COLORES_CATEGORIA.length]} 
                            tareas={tareas.filter((tarea) => tarea.categoriaId === categoria.id)}
                            miembros={miembros} 
                            /* Y a cada <Columna> pasale una prop más: */
                            onCrearTarea={crearTarea}
                            onEliminarTarea={eliminarTarea}
                            // A cada <Columna>, una prop más:
                            onEditarCategoria={setCategoriaEditandoId}
                            onEliminarCategoria={eliminarCategoria}
                            onAbrirTarea={setTareaAbiertaId}
                        />
                    ))}

                    {/* Si hay MENOS de 4 categorías: */}
                    {categorias.length < 4 ? (
                        <div className="columna columna-nueva">
                            <FormRapido
                                key={categorias.length}
                                textoBoton="+ Añadir categoría"
                                etiqueta="Nombre de la nueva categoría"
                                placeholder="Ej: Pendiente"
                                onCrear={crearCategoria}
                            />
                        </div>
                    ) : (
                        <p className="limite-categorias texto-suave">
                            Llegaste al máximo de 4 categorías.
                        </p>
                    )}
                    
                </div>
            </main>

            {/* Al final del JSX, después de </main>: */}
            {/* TODO 7: si hay categoriaEditando → <EditarCategoria categoria miembros onEditar onCerrar /> */}
            {categoriaEditando && (
                <EditarCategoria 
                    categoria={categoriaEditando} 
                    miembros={miembros} 
                    onEditar={editarCategoria} 
                    onCerrar={() => setCategoriaEditandoId(null)} 
                    />
                )}

            {tareaAbierta && (
                <TareaDetalle
                    tarea={tareaAbierta}
                    categorias={categorias}
                    miembros={miembros}
                    usuarios={usuarios}
                    onEditar={editarTarea}
                    onCerrar={() => setTareaAbiertaId(null)}
                />
            )}

            {verIntegrantes && (
                <Integrantes 
                    miembros={miembros} 
                    noMiembros={noMiembros} 
                    creadorId={proyecto.usuarioId}
                    puedeQuitar={user.id === proyecto.usuarioId}
                    onQuitar={quitarIntegrante}
                    onAgregar={agregarIntegrante} 
                    onCerrar={() => setVerIntegrantes(false)} />
            )}
        </>
    );
};

export default Tablero;