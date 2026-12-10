import { useEffect, useState } from "react";

// Formulario de un solo campo que se abre con un botón (como en Trello).
// Lo usamos para crear tareas y categorías.
const FormRapido = ({ textoBoton, etiqueta, placeholder, onCrear }) => {
  const [mostrar, setMostrar] = useState(false);
  const [enviando, setEnviando] = useState(false); // evita crear dos veces con doble clic
  
  async function crear(e) {
    e.preventDefault();

    const form = e.target;
    const texto = form.elements.texto.value.trim();

    // TODO 1: si el texto está vacío, cortar
    if(texto.length === 0) return 

    // TODO 2: marcar "enviando", ESPERAR a onCrear(texto) y desmarcar "enviando"
    setEnviando(true)

    try {
      await onCrear(texto)
      form.reset();
      form.elements.texto.focus(); // el cursor vuelve al campo de texto
    } catch (error) {
      console.log("Error al crear tarea", error)
    } finally {
      setEnviando(false)
    }
    
  }

  // TODO 3: si NO hay que mostrar el formulario, devolver solo el botón:
  // <button className="btn btn-texto btn-bloque" onClick={...}>{textoBoton}</button>
  if(!mostrar) return <button className="btn btn-texto btn-bloque" onClick={() => setMostrar(true)}>{textoBoton}</button>

  return (
    <form className="form-rapido" onSubmit={crear}>
      <label>
        <span className="solo-lectores">{etiqueta}</span>
        <input
          className="input"
          name="texto"
          placeholder={placeholder}
          autoFocus
          required
          onKeyDown={(e) => e.key === "Escape" && setMostrar(false)}
        />
      </label>

      <div className="acciones-izq">
        <button
          type="submit"
          className="btn btn-primario"
          disabled={enviando}
        >
          {enviando ? "Guardando..." : "Añadir"}
        </button>

        {/* TODO 4: botón "Cancelar" (type="button", className="btn btn-texto") que oculte el formulario */}
        <button type="button" className="btn btn-texto" onClick={() => setMostrar(false)}>Cancelar</button>
      </div>
    </form>
  );
};

export default FormRapido;