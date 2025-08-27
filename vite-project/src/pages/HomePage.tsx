import { Link } from "react-router-dom";
import xnovaLogo from "../assets/xnova-logo.png";
 
const HomePage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center space-y-8 bg-white">
      
      {/* Logo */}
      <Link to="/">
        <img
          src={xnovaLogo}
          alt="XNova Logo"
          className="w-40 h-auto mx-auto"
        />
      </Link>

      {/* Título */}
      <h1 className="text-3xl font-bold">
        Bienvenido a{" "}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500">
          XNovaTecnologia!
        </span>
      </h1>

      {/* Subtítulo */}
      <p className="text-base text-gray-700 max-w-md">
        Conéctate a las nuevas propuestas tecnológicas y muestra tus avances científicos
      </p>

      {/* Botones */}
      <div className="flex flex-col gap-4 w-full max-w-xs justify-center">
        <Link to="/registrar-cuenta">
          <button className="w-full px-6 py-2 rounded-full text-white font-semibold shadow-md bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 hover:opacity-90 transition">
            Registrarse
          </button>
        </Link>

        <Link to="/login">
          <button className="w-full px-6 py-2 rounded-full text-white font-semibold shadow-md bg-gradient-to-r from-blue-500 to-cyan-400 hover:opacity-90 transition">
            Iniciar sesión
          </button>
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
