import axios from "axios"

const URL = import.meta.env.VITE_URL_BACK_DEV

export const traerTareas = (proyectoId) => axios.get(`${URL}/tareas?proyectoId=${proyectoId}`)
export const guardarTarea = (tarea) => axios.post(`${URL}/tareas`, tarea)
export const actualizarTarea = (id, cambios) => axios.patch(`${URL}/tareas/${id}`, cambios)
export const borrarTarea = (id) => axios.delete(`${URL}/tareas/${id}`)