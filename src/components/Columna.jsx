import TareaCard from "./TareaCard";
import FormRapido from "./FormRapido";
import { Avatares } from "./Avatar";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import Confirmar from "./Confirmar";

const Columna = ({ categoria, color, tareas, miembros, onCrearTarea, onEliminarTarea, onEditarCategoria, onEliminarCategoria, onAbrirTarea }) => {

  const [confirmando, setConfirmando] = useState(false)
  
  const responsables = miembros.filter((miembro) => categoria.asignados?.includes(miembro.id)) /* TODO 1: los miembros cuyo id está en categoria.asignados */

  return (
    // "--color" es una variable CSS: la usa el borde de arriba de la columna
    <section
      className="columna"
      style={{ "--color": color }}
      aria-label={`Categoría ${categoria.nombre}`}
    >
      <div className="columna-header">
        <h2>{categoria.nombre}</h2>
        <span className="contador" title="Cantidad de tareas">
          {/* TODO 2: cuántas tareas hay */}
          {tareas.length}
        </span>

        <div className="columna-acciones">
          <button className="btn-icono btn-icono-editar" onClick={() => onEditarCategoria(categoria.id) /* TODO 8: avisar con el id de esta categoría */} 
            aria-label={`Editar categoría ${categoria.nombre}`}>
              <Pencil size={14} />
          </button>

          <button className="btn-icono btn-icono-eliminar" onClick={() => setConfirmando(true)}
            aria-label={`Eliminar categoría ${categoria.nombre}`}>
              <Trash2 size={14} />
          </button>
        </div>
        
      </div>

      <div className="columna-responsables">
        { /* TODO 3: si hay responsables → los <Avatares ... chico /> y el texto "Responsables"
          si no → el texto "Sin responsables" */
        (responsables.length > 0) ? 
            <>
              <p>Responsables:</p>
              <Avatares usuarios={responsables} chico={true}  />
            </>
            :
              <p>Sin responsables</p>
            }
      </div>

      <div className="columna-tareas">
        {/* TODO 4: si no hay tareas → <p className="columna-vacia">Sin tareas todavía</p> */}
        {tareas.length === 0 && <p className="columna-vacia">Sin tareas todavía</p>} 

        {/* TODO 5: una <TareaCard> por cada tarea */}
        {tareas.map((tarea) => (
            <TareaCard 
              key={tarea.id} 
              tarea={tarea} 
              miembros={miembros} 
              onAbrir={onAbrirTarea}
              onEliminar={onEliminarTarea}
              />
        ))}
      </div>

      {/* Recibe una prop nueva: onCrearTarea. Importá FormRapido. */}
      {/* Debajo de "columna-tareas": */}
      <div className="columna-pie">
        <FormRapido
          textoBoton="+ Añadir tarea"
          etiqueta={`Título de la nueva tarea en ${categoria.nombre}`}
          placeholder="Título de la tarea"
          onCrear={(titulo) => onCrearTarea(titulo, categoria.id)}
        />
      </div>

      {confirmando && (
        <Confirmar 
          titulo="Eliminar categoría"
          texto={`¿Eliminar categoría "${categoria.nombre}" y todas sus tareas?`}
          textoConfirmar="Eliminar"
          onConfirmar={() => onEliminarCategoria(categoria.id)}
          onCancelar={() => setConfirmando(false)}
        />
      )}
    </section>
  );
};

export default Columna;