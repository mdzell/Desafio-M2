import { Repositorio } from "../types";

interface Props {

    repo: Repositorio;

    abrirModal: (repo: Repositorio) => void;

}

function RepoCard({ repo, abrirModal }: Props) {

    return (

        <div

            onClick={() => abrirModal(repo)}

            className="bg-white rounded-xl shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer p-5"

        >

            <h2 className="font-bold text-lg text-blue-800">

                {repo.name}

            </h2>

            <p className="text-gray-600 mt-3 line-clamp-3">

                {repo.description || "Sem descrição"}

            </p>

        </div>

    );

}

export default RepoCard;