import { useEffect, useRef } from "react";

// Ventana modal con la etiqueta <dialog> de HTML.
// El navegador ya resuelve: cerrar con Escape, fondo oscuro y no poder usar lo de atrás.
const Modal = ({ titulo, subtitulo, ancho, onCerrar, children }) => {
  const dialogo = useRef(null)

  useEffect(() => {
    if (!dialogo.current.open) dialogo.current.showModal()
  }, [])

  // Si se hace clic en el fondo (fuera del contenido), se cierra
  function clicEnFondo(e) {
    if (e.target === dialogo.current) onCerrar()
  }

  return (
    <dialog
      ref={dialogo}
      className={ancho ? "modal modal-ancho" : "modal"}
      onClose={onCerrar}
      onClick={clicEnFondo}
      aria-labelledby="modal-titulo"
    >
      <div className="modal-header">
        <div>
          <h2 id="modal-titulo">{titulo}</h2>
          {subtitulo && <p className="texto-suave">{subtitulo}</p>}
        </div>
        <button className="btn-icono" onClick={onCerrar} aria-label="Cerrar">✕</button>
      </div>
      <div className="modal-cuerpo">{children}</div>
    </dialog>
  );
}

export default Modal