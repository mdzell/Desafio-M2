import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {

    const [usuario, setUsuario] = useState("");

    const navigate = useNavigate();

    function buscar() {

        if (usuario.trim() === "") {

            alert("Digite um usuário");

            return;

        }

        navigate(`/perfil?user=${usuario}`);

    }

    return (

        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <div className="bg-white shadow-lg rounded-lg p-8 w-96">

                <h1 className="text-3xl font-bold text-center mb-6">

                    GitHub Explorer

                </h1>

                <input
                    type="text"
                    placeholder="Digite um usuário"
                    className="border w-full p-2 rounded mb-4"
                    value={usuario}
                    onChange={(e) => setUsuario(e.target.value)}
                />

                <button
                    onClick={buscar}
                    className="bg-blue-700 text-white w-full p-2 rounded hover:bg-blue-800"
                >
                    Buscar
                </button>

            </div>

        </div>

    );

}

export default Home;