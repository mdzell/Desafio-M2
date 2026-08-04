import { Repositorio } from "../types";

interface Props {

    repo: Repositorio;

    fechar: () => void;

}

function RepoModal({ repo, fechar }: Props) {

    return (

        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">

            <div className="bg-white rounded-lg shadow-xl p-6 w-[450px]">

                <h2 className="text-2xl font-bold mb-4">

                    {repo.name}

                </h2>

                <p className="mb-2">

                    <strong>Visibilidade:</strong> {repo.visibility}

                </p>

                <p className="mb-2">

                    <strong>Linguagem:</strong> {repo.language || "Não informada"}

                </p>

                <p className="mb-4">

                    <strong>Descrição:</strong> {repo.description || "Sem descrição"}

                </p>

                <a

                    href={repo.html_url}

                    target="_blank"

                    rel="noreferrer"

                    className="text-blue-700 underline"

                >

                    Abrir repositório

                </a>

                <div className="mt-6 text-right">

                    <button

                        onClick={fechar}

                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"

                    >

                        Fechar

                    </button>

                </div>

            </div>

        </div>

    );

}

export default RepoModal;