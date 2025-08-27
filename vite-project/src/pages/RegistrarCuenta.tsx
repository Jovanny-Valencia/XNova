import { useState } from "react"
import { useNavigate } from "react-router-dom"

const RegistrarCuenta = () => {
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [contrasena, setContrasena] = useState ('');
    const  navigate =useNavigate();


    // La lógica se pone aquí, dentro de un evento
    const handleSumit =(e:React.FormEvent)=>{ 
      e.preventDefault()
    
     //Validacion basica
    if  (!nombre || !correo || !contrasena) {
        alert('Por favor completa todos los campos');
        return
     }
     
     // Aqui podrias hacer el llamado al backen para registar el usuario
     console.log({ nombre, correo, contrasena });

     // Luego de registrar,redirigir al login
     navigate('/iniciar-sesion');
    
    }

   

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-gray-100">
      <h1 className="text-3xl sm:text-5xl font-extrabold mb-6 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 text-transparent bg-clip-text">Crear Cuenta</h1>
      <p className='text-lg text-gray-700 mb-8 max-w-xs'> Registrate y encuentra  todos los proyectos tecnologicos del fucturo</p>

      <form onSubmit={handleSumit} className="w-full max-w-sm space-y-4">
        {/*campo nombre*/}
         <div>
           <input
           type="text"
           placeholder="Nombre completo"
           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus: ring-cyan-400"
           value={nombre}
           onChange={(e) => setNombre(e.target.value)}
            />
          </div>

          {/*campo correo*/}
          <div>
            <input
            type="email"
            placeholder="Correo electronico"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            />
          </div>
          

          {/*Campo contrasena*/}
          <div>
            <input
            type="password"
            placeholder="Contarsena"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
            value={contrasena}
            onChange={(e)=> setContrasena(e.target.value)}
            />
          </div>

          {/*Boton para enviar el formulario*/}
          <div>
            <button
            type="submit"
            className="bg-gradient-to-r  from-pink-500 via-purple-500 to-orange-500  px-6 py-2 rounded-full hover:opacity-90 transition">
              Registrarse
            </button>
          </div>
        </form>
      </div>
  )
}

export default RegistrarCuenta