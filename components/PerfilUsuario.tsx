import { Usuario } from "../types";

interface Props {

    usuario: Usuario;

}

function PerfilUsuario({ usuario }: Props) {

    return (

        <div className="bg-white rounded-lg shadow p-6 text-center">

            <img
                src={usuario.avatar_url}
                alt={usuario.name}
                className="w-32 h-32 rounded-full mx-auto"
            />

            <h2 className="text-2xl font-bold mt-4">

                {usuario.name}

            </h2>

            <p className="text-gray-600">

                @{usuario.login}

            </p>

            <p className="mt-3">

                {usuario.bio || "Sem biografia"}

            </p>

        </div>

    );

}

export default PerfilUsuario;