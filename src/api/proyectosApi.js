import axios from "axios"

const URL = import.meta.env.VITE_URL_BACK_DEV

export const traerProyectos = () => axios.get(`${URL}/proyectos`)
export const traerProyectoPorId = (id) => axios.get(`${URL}/proyectos/${id}`)
export const guardarProyecto = (proyecto) => axios.post(`${URL}/proyectos`, proyecto, console.log(proyecto))
export const actualizarProyecto = (id, cambios) => axios.patch(`${URL}/proyectos/${id}`, cambios)
export const borrarProyecto = (id) => axios.delete(`${URL}/proyectos/${id}`)