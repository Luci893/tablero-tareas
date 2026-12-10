import { useContext, useState } from "react";
import { SessionContext } from "../context/sessionContext";
import Modal from "./Modal";
// import { Avatar } from "./Avatar";
import SelectorUsuarios from "./SelectorUsuarios";
import { Avatar } from "./Avatar";

const TareaDetalle = ({ tarea, categorias, miembros, usuarios, onEditar, onCerrar }) => {
    const { user } = useContext(SessionContext);
    const [guardando, setGuardando] = useState(false); // bloquea los controles mientras se guarda
    const [mensaje, setMensaje] = useState("");

    // Todos los cambios pasan por acá. Quien guarda en la API es el Tablero (onEditar)
    async function guardar(cambios) {
        // TODO 1: igual que en EditarCategoria, pero con tarea.id
        try {
            setGuardando(true)
            const res = await onEditar(tarea.id, cambios)
            return res
        } catch (err) {
            console.log("Error al editar tarea", err)
        } finally {
            setGuardando(false)
        }
    }

    async function guardarDescripcion(e) {
        e.preventDefault();
        // TODO 2: guardar { descripcion } (el texto del textarea, sin espacios de más)
        const descripcion = e.target.elements.descripcion.value.trim()

        // y si salió bien → mensaje "Descripción guardada"
        if( descripcion && guardar({descripcion})){
            setMensaje("Descripción guardada")
        }
    }

    // Agregá estas funciones debajo de guardarDescripcion
    async function publicarComentario(e) {
      e.preventDefault();

      const form = e.target;
      const texto = form.elements.texto.value.trim();

      if (!texto) return;

      const nuevoComentario = {
        // TODO 1: id con Date.now(), usuarioId del usuario logueado, texto,
        // y la fecha de hoy: new Date().toLocaleDateString("es-AR")
        id: Date.now(),
        usuarioId: user.id,
        texto: texto,
        fecha: new Date().toLocaleDateString("es-AR")
      };

      // TODO 2: guardar los comentarios (los que había + el nuevo). Si salió bien → form.reset()
      const salioBien = await guardar({comentarios: [...tarea.comentarios, nuevoComentario]}) 
      salioBien && form.reset()

    }

    // El comentario solo guarda el id del autor: buscamos sus datos en la lista de usuarios
    function autorDe(usuarioId) {
      // TODO 3: buscar el usuario. Si no existe → { id: 0, nombreCompleto: "Usuario desconocido" }
      const encontrado = usuarios.find((usuario) => usuario.id === usuarioId) || { id: 0, nombreCompleto: "Usuario desconocido" }

      return encontrado
    }

    const comentarios = [...tarea.comentarios].reverse() /* TODO 4: una COPIA de tarea.comentarios, invertida (los más nuevos primero) */;

    const categoria = tarea.categoriaId /* La categoría de esta tarea (para el subtítulo) */;

    return (
        <Modal
            titulo={tarea.titulo}
            subtitulo={categoria && `En la categoría ${categoria.nombre}`}
            ancho
            onCerrar={onCerrar}
        >
            <div className="detalle">
                <div>
                    <section className="seccion">
                        <h3>Descripción</h3>

                        <form onSubmit={guardarDescripcion}>
                            <label htmlFor="descripcion" className="solo-lectores">
                                Descripción
                            </label>

                            <textarea
                                id="descripcion"
                                name="descripcion"
                                className="input"
                                defaultValue={tarea.descripcion}
                                placeholder="Agregá más detalles sobre la tarea (opcional)"
                                onChange={() => setMensaje("")}
                            />

                            <div className="acciones-izq">
                                <button
                                    type="submit"
                                    className="btn btn-secundario"
                                    disabled={guardando}
                                >
                                    Guardar descripción
                                </button>

                                {mensaje && (
                                    <span className="texto-exito" role="status">
                                        {mensaje}
                                    </span>
                                )}
                            </div>
                        </form>
                    </section>

                    {/* Donde dice "Los comentarios van acá" */}
                    <section className="seccion">
                      <h3>Comentarios ({tarea.comentarios.length})</h3>

                      <form className="form-comentario" onSubmit={publicarComentario}>
                        <Avatar usuario={user} chico />

                        <div>
                          <label htmlFor="comentario" className="solo-lectores">
                            Escribir un comentario
                          </label>

                          <textarea
                            id="comentario"
                            name="texto"
                            className="input"
                            rows={2}
                            placeholder="Escribí un comentario..."
                            required
                          />

                          <div className="acciones-izq">
                            <button
                              type="submit"
                              className="btn btn-primario"
                              disabled={guardando}
                            >
                              Publicar
                            </button>
                          </div>
                        </div>
                      </form>

                      {/* TODO 5: si no hay comentarios → <p className="texto-suave" style={{ marginTop: 16 }}>Todavía no hay
                          comentarios.</p>
                          si hay → <ul className="comentarios"> con un <li> por comentario: */}
                      {comentarios.length == 0 ? (
                        <p className="texto-suave" style={{ marginTop: 16 }}>Todavía no hay comentarios.</p>
                      ) : (
                        <ul className="comentarios">
                            {comentarios.map((comentario) => { 
                                const autor = autorDe(comentario.usuarioId)
            
                                return (<li key={comentario.id} className="comentario">
                                    <Avatar usuario={autor} chico />

                                    <div className="comentario-cuerpo">
                                      <p className="comentario-autor">
                                        {autor.nombreCompleto}
                                        <span className="comentario-fecha">{comentario.fecha}</span>
                                      </p>

                                      <p className="comentario-texto">{comentario.texto}</p>
                                    </div>
                                </li>) 
                            })
                        }
                        </ul>
                      )}
                      
                    </section>
                </div>

                <aside className="detalle-lateral">
                    <div className="campo">
                        <label htmlFor="estado">Estado</label>

                        <select
                            id="estado"
                            className="input"
                            value={tarea.categoriaId}
                            disabled={guardando}
                            onChange={(e) => guardar( {categoriaId: Number(e.target.value)} ) /* TODO 4: guardar la categoría elegida (¡el value es texto!) */}
                        >
                            {/* TODO 5: un <option> por categoría (value = id, texto = nombre) */}
                            {categorias.map((categoria) => (
                                <option key={categoria.id} value={categoria.id}>{categoria.nombre}</option>
                            ))}
                        </select>
                    </div>

                    <p className="etiqueta">Asignados</p>

                    {/* TODO 6: <SelectorUsuarios> con los miembros, los asignados de la tarea,
                        deshabilitado mientras se guarda, y que guarde los asignados nuevos */}
                        <SelectorUsuarios
                            usuarios={miembros} 
                            seleccionados={tarea.asignados}
                            deshabilitado={guardando}
                            onCambiar={(asignados) => guardar( {asignados} )}
                        />
                </aside>
            </div>
        </Modal>
    );
};

export default TareaDetalle;