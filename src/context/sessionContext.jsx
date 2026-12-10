import { createContext, useState } from "react";

export const SessionContext = createContext();

function UserContextProvider({ children }) {
    // TODO 1: valor inicial = lo guardado en localStorage con la clave "usuario"
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

    function login(usuario) {
        // TODO 2: guardar el usuario en el estado
        setUser(usuario)

        // TODO 3: guardarlo también en localStorage
        localStorage.setItem("user", JSON.stringify(usuario))
    }

    function logout() {
        // TODO 4: borrarlo del estado y de localStorage
        setUser(null)
        localStorage.removeItem("user")
    }

    return (
        <SessionContext.Provider value={{ user, login, logout }}>
            {children}
        </SessionContext.Provider>
    );
}

export default UserContextProvider