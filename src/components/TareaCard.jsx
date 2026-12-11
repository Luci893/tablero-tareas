import { Trash2 } from "lucide-react";
import { Avatares } from "./Avatar";
import Confirmar from "./Confirmar";
import { useState } from "react";

// La tarjeta muestra lo justo para reconocer la tarea. El resto está en el detalle.
// Es un <button> para que también se pueda abrir con el teclado (lo conectamos el Día 10).
const TareaCard = ({ tarea, miembros, onAbrir, onEliminar }) => {

    const [confirmando, setConfirmando] = useState(false)

    const asignados = miembros.filter((miembro) => tarea.asignados.includes(miembro.id))/* TODO 1: los miembros cuyo id está en tarea.asignados */
    const cantidadComentarios = tarea.comentarios.length

    return (
        <div className="tarea-item">
            <button className="tarea-card" onClick={() => onAbrir(tarea.id) /* TODO 9: avisar con el id de la tarea */}>
                <span className="tarea-titulo">{tarea.titulo}</span>

                {/* TODO 2: TODO lo de abajo se muestra SOLO si la tarea tiene descripción,
                    O tiene comentarios, O tiene asignados */}

                {(tarea.descripcion || cantidadComentarios > 0 || asignados.length > 0) && (
                <span className="tarea-meta">
                    <span className="indicadores">
                        {/* TODO 3: este span se muestra SOLO si la tarea tiene descripción */}
                        {tarea.descripcion && (
                        <span className="indicador" title="Tiene descripción">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                <rect x="2" y="3" width="12" height="1.6" rx=".8" />
                                <rect x="2" y="7.2" width="12" height="1.6" rx=".8" />
                                <rect x="2" y="11.4" width="8" height="1.6" rx=".8" />
                            </svg>
                        </span>)}

                        {/* TODO 4: este span se muestra SOLO si hay comentarios */}
                        { cantidadComentarios > 0 && (
                        <span className="indicador" title="Comentarios">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                <path d="M3 2h10a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H7l-3.5 3v-3H3a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" />
                            </svg>
                            {cantidadComentarios}
                        </span>)}

                    </span>

                    <Avatares usuarios={asignados} chico />
                </span>
                )}
            </button>

            <button className="btn-icono btn-icono-eliminar tarea-eliminar" onClick={() => setConfirmando(true)}>
                <Trash2 size={14} />
            </button>

            {confirmando && (
                <Confirmar 
                    titulo="Eliminar tarea"
                    texto={`¿Eliminar la tarea "${tarea.titulo}"? Se pierden también sus comentarios.`}
                    textoConfirmar="Eliminar"
                    onConfirmar={() => onEliminar(tarea.id)}
                    onCancelar={() => setConfirmando(false)}
                />
            )}
        </div>
    );
}

export default TareaCard