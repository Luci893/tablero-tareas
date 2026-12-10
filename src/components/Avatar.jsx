// Colores con buen contraste para texto blanco. Cada usuario tiene siempre el mismo (según su id)
const COLORES = [
    "#4c56c9",
    "#0b7285",
    "#23783a",
    "#c2255c",
    "#b8460b",
    "#6741d9"
];

// Círculo con las iniciales del usuario
export const Avatar = ({ usuario, chico }) => {
    // TODO 1: "Ana Gomez" → "AG" (máximo 2 letras, en mayúscula)
    const iniciales = usuario.nombreCompleto.split(" ").map((palabra) => palabra[0]).join("").slice(0, 2).toUpperCase()

    return (
        <span
            className={ chico ? "avatar avatar-chico" : "avatar" /* TODO 2: "avatar avatar-chico" si chico es true; si no, "avatar" */}
            style={{ backgroundColor: COLORES[(usuario.id-1) % COLORES.length] /*background: TODO 3: un color de COLORES según usuario.id */ }}
            title={usuario.nombreCompleto}
        >
            {iniciales}
        </span>
    );
};

// Varios avatares superpuestos. Si hay más de "max", muestra "+N"
export const Avatares = ({ usuarios, max = 3, chico }) => {
    // TODO 4: "visibles" = los primeros "max" usuarios
    const visibles = usuarios.slice(0, max)

    // TODO 5: "resto" = cuántos quedaron afuera
    const resto = usuarios.length - visibles.length

    return (
        <span className="avatares">
            {/* TODO 6: un <Avatar> por cada usuario visible (¡con key!) */}
            {visibles.map((userVisible) =>(
                <Avatar key={userVisible.id} usuario={userVisible} chico={chico}/>
            ))}

            {/* TODO 7: si resto > 0 → <span className="avatar avatar-mas">+{resto}</span> */}
            {resto > 0 && <span className={chico ? "avatar avatar-chico avatar-mas" : "avatar avatar-mas"}>+{resto}</span>}
        </span>
    );
};
