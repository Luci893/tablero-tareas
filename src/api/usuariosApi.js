import axios from "axios"

const URL = import.meta.env.VITE_URL_BACK_DEV

export const traerUsuarios = () => axios.get(`${URL}/usuarios`)
export const buscarUsuarioPorEmail = (email) => axios.get(`${URL}/usuarios?email=${email}`)
export const guardarUsuario = (usuario) => axios.post(`${URL}/usuarios`, usuario)



