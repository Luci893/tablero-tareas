import { useEffect, useState } from "react"
import Navbar from "./Navbar"


function Tarea(){

    useEffect(() =>{
      const cantidadPendientes = tareas.filter((t) => t.hecha == false).length
      document.title = `"${cantidadPendientes} tareas pendientes".`
    }, [tareas])

    const agregarTarea = (e) =>{
      e.preventDefault()

      // Traer datos del input y colocarlo en variables
      const titulo = e.target.elements.titulo.value
      const descripcion = e.target.elements.descripcion.value

      // Crear nueva tarea
      const nuevaTarea = { 
        id: tareas.length + 1,
        titulo: titulo,
        descripcion: descripcion,
        hecha: false
      }  

      // Setear nueva tarea
      setTareas([...tareas, nuevaTarea])

      e.target.reset()
    }

    function cambiarEstado(mensaje, id){
      setTareas(tareas.map((tarea) => tarea.id === id ? {...tarea, hecha: !tarea.hecha} : tarea))
      console.log(mensaje)
    }

    return(
        <>
        <Navbar />
        <form className='formulario' onSubmit={agregarTarea}>
          <p className='tituloForm'><b>Acá puedes agregar una tarea:</b></p>
          <input type="text" name='titulo' className='inputAgregar' placeholder='Escribe el titulo de la tarea'/><br />
          <input type="text" name='descripcion' className='inputAgregar' placeholder='Escribe una descripcion'/><br />
          <button type="submit" className='btnAgregar'>Agregar Tarea</button>
        </form>

        <h3>Lista de Tareas:</h3>
        <div className='divTareas'>
        {/* Se recorre lista de tareas con map y se muestra*/}
          {tareas.map((tarea) =>(
            <div key={tarea.id}>
                <input type="checkbox" id="checkboxTarea" className="inputCheck" checked={tarea.hecha} onChange={() => cambiarEstado('La tarea cambio su estado a hecha', tarea.id)}/>
                <label htmlFor="checkboxTarea" className={tarea.hecha ? "tachada" : ""}>Tarea: {tarea.titulo}, Descripción: {tarea.descripcion}</label>
            </div>
          ))}
        </div>
    
        </>
    )
}

export default Tarea