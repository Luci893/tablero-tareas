import axios from "axios"

const URL = import.meta.env.VITE_URL_BACK_DEV

export const traerCategorias = (proyectoId) => axios.get(`${URL}/categorias?proyectoId=${proyectoId}`)
export const guardarCategoria = (categoria) => axios.post(`${URL}/categorias`, categoria)
export const actualizarCategoria = (id, cambios) => axios.patch(`${URL}/categorias/${id}`, cambios)
export const borrarCategoria = (id) => axios.delete(`${URL}/categorias/${id}`)