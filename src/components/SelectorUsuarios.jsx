import { Avatar } from "./Avatar";

// Lista de checkboxes para elegir usuarios (se usa en tareas y categorías).
// "seleccionados" es un array de ids. Al tildar o destildar avisa el array nuevo.
const SelectorUsuarios = ({ usuarios, seleccionados, deshabilitado, onCambiar }) => {
  function alternar(usuarioId) {
    // TODO 1: si el id YA está en seleccionados → avisar el array SIN ese id
    if(seleccionados.includes(usuarioId)){
        onCambiar(seleccionados.filter((id) => id !== usuarioId))
    } else{ 
        // si NO está → avisar el array CON ese id agregado
        onCambiar([...seleccionados, usuarioId])
    }
  }

  return (
    <>
     {/* TODO 2: si no hay usuarios → <p className="texto-suave">No hay integrantes para asignar.</p> */}
    {usuarios.length === 0 && <p className="texto-suave">No hay integrantes para asignar.</p>}

    <div className="lista-check">
      {usuarios.map((usuario) => (
        <label key={usuario.id} className="opcion-usuario">
          <input
            type="checkbox"
            checked={seleccionados.includes(usuario.id)} /* TODO 3: ¿está este usuario en seleccionados? */
            disabled={deshabilitado}
            onChange={() => alternar(usuario.id)} /* TODO 4: llamar a alternar con el id de este usuario */
          />

          <span className="usuario-fila">
            <Avatar usuario={usuario} chico />
            <span className="usuario-datos">
              {usuario.nombreCompleto}
              <small>{usuario.email}</small>
            </span>
          </span>
        </label>
      ))}
    </div>
    </>
  );
};

export default SelectorUsuarios;