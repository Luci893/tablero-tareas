import { useState } from "react";
import Modal from "./Modal";
import SelectorUsuarios from "./SelectorUsuarios";

const EditarCategoria = ({ categoria, miembros, onEditar, onCerrar }) => {
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState("");

  // Quien guarda en la API es el Tablero (onEditar)
  async function guardar(cambios) {
    // TODO 1: marcar "guardando", esperar onEditar(categoria.id, cambios), desmarcar
    // y devolver lo que respondió onEditar (true o false)
    try {
        setGuardando(true)
        const res = await onEditar(categoria.id, cambios)
        return res
    } catch (err) {
        console.log("Error al editar categoria", err)
    } finally {
        setGuardando(false)
    }
  }

  async function guardarNombre(e) {
    e.preventDefault();
    const nombre = e.target.elements.nombre.value.trim();
    // TODO 2: si hay nombre y guardar({ nombre }) salió bien → mensaje "Nombre guardado"
    console.log(nombre)
    if(nombre && await guardar({ nombre })) { 
      setMensaje("Nombre guardado")
    }
    
  }

  return (
    <Modal
      titulo="Editar categoría"
      subtitulo={categoria.nombre}
      onCerrar={onCerrar}
    >
      <form onSubmit={guardarNombre}>
        <div className="campo">
          <label htmlFor="nombre-categoria">Nombre</label>
          <input
            id="nombre-categoria"
            className="input"
            name="nombre"
            defaultValue={categoria.nombre}
            required
            onChange={() => setMensaje("")}
          />
        </div>

        <div className="acciones-izq">
          <button
            type="submit"
            className="btn btn-secundario"
            disabled={guardando}
          >
            Guardar nombre
          </button>
          {mensaje && (
            <span className="texto-exito" role="status">
              {mensaje}
            </span>
          )}
        </div>
      </form>

      <hr className="separador" />

      <p className="etiqueta">Responsables</p>
      <p className="texto-suave" style={{ margin: "4px 0 10px" }}>
        Integrantes del proyecto a cargo de esta categoría.
      </p>

      <SelectorUsuarios
        usuarios={miembros}
        seleccionados={categoria.asignados}
        deshabilitado={guardando}
        onCambiar={(asignados) => guardar({ asignados: asignados}) /* TODO 3: guardar los asignados nuevos */}
      />
    </Modal>
  );
};

export default EditarCategoria;