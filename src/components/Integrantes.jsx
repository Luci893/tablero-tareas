import { useState } from "react";
import Modal from "./Modal";
import { Avatar } from "./Avatar";
import Confirmar from "./Confirmar";
import { UserX } from "lucide-react";

const Integrantes = ({ miembros, noMiembros, creadorId, puedeQuitar, onQuitar, onAgregar, onCerrar }) => {
  const [error, setError] = useState("")
  const [exito, setExito] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [quitandoId, setQuitandoId] = useState(null)
  const [aQuitar, setAQuitar] = useState(null)

  async function agregar(e) {
    e.preventDefault();

    const form = e.target;

    setError("");
    setExito("");
    setEnviando(true);

    try {
      // El Tablero busca el usuario y lo guarda. Devuelve un texto de error, o "" si salió bien
      const resultado = await onAgregar(form.elements.email.value.trim());

      // TODO 6: si hay resultado → es un error: mostrarlo
      // si no → exito "Integrante agregado al proyecto." y limpiar el formulario
      if(resultado.length > 0) {
          setError(resultado)
      } else {
          setExito("Integrante agregado al proyecto.")
          form.reset()
      }
    } catch(err) {
      console.log("Error al agregar integrante", err)
      setError("No se pudo agregar al integrante")
    } finally {
      setEnviando(false)
    }
    
  }

  async function quitar() {
    const miembro = aQuitar
    setAQuitar(null) // cierra el cuadro

    setQuitandoId(miembro.id)
    try {
      await onQuitar(miembro.id)
    } finally {
      setQuitandoId(null)
    }
  }

  return (
    <>
    <Modal titulo="Integrantes del proyecto" onCerrar={onCerrar}>
      <ul className="lista-integrantes">
        {miembros.map((miembro) => (
            <li key={miembro.id} className="usuario-fila">
              <Avatar usuario={miembro} />
              <span className="usuario-datos">{miembro.nombreCompleto}<small>{miembro.email}</small></span>
              {(miembro.id === creadorId) && <span className="chip">Creador</span>} 
              {puedeQuitar && miembro.id !== creadorId && (
                <button 
                  type="button"
                  className="btn btn-quitar"
                  onClick={() => setAQuitar(miembro)}
                  disabled={quitandoId !== null}
                >
                  <UserX size={15} />
                  {quitandoId === miembro.id ? "Quitando..." : "Quitar"}
                </button>
              )}
            </li>
        ))}
      </ul>

      <hr className="separador" />

      <form onSubmit={agregar}>
        <div className="campo">
          <label htmlFor="email-integrante">Agregar integrante por email</label>

          {/* El datalist sugiere los emails de usuarios registrados que todavía no están en el proyecto */}
          <input
            id="email-integrante"
            className="input"
            type="email"
            name="email"
            list="usuarios-registrados"
            placeholder="nombre@mail.com"
            required
            onChange={() => {
              setError("");
              setExito("");
            }}
          />

          <datalist id="usuarios-registrados">
            {/* TODO 8: un <option> por cada usuario de noMiembros (value = email) */}
            {noMiembros.map((noMiembro) => (
                <option key={noMiembro.id} value={noMiembro.email}>{noMiembro.nombreCompleto}</option>
            ))}
          </datalist>

          {error && (
            <span className="error-campo" role="alert">
              {error}
            </span>
          )}

          {exito && (
            <span className="texto-exito" role="status">
              {exito}
            </span>
          )}

          {!error && !exito && (
            <span className="texto-suave">
              {/* TODO 9: si hay noMiembros → "Solo se pueden agregar usuarios que ya estén registrados."
                  si no → "Todos los usuarios registrados ya son integrantes." */}
                  {noMiembros.length > 0 
                    ? "Solo se pueden agregar usuarios que ya estén registrados."
                    : "Todos los usuarios registrados ya son integrantes."
                    }
            </span>
          )}
        </div>

        <div className="acciones">
          <button
            type="submit"
            className="btn btn-primario"
            disabled={enviando}
          >
            {enviando ? "Agregando..." : "Agregar integrante"}
          </button>
        </div>
      </form>
    </Modal>

    {aQuitar && (
      <Confirmar 
        titulo="Quitar integrante"
        texto={`¿Estas seguro de quitar a ${aQuitar.nombreCompleto} del proyecto`}
        textoConfirmar="Sí, quitar"
        onConfirmar={quitar}
        onCancelar={() => setAQuitar(null)}
      />
    )}
    </>
  )
}

export default Integrantes;