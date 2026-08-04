import { useEffect, useState } from "react";

import { Usuario, Repositorio } from "../types";

import PerfilUsuario from "../components/PerfilUsuario";
import RepoCard from "../components/RepoCard";
import RepoModal from "../components/RepoModal";
import Loading from "../components/Loading";
import { useSearchParams, useNavigate } from "react-router-dom";    

function Perfil() {

    const [searchParams] = useSearchParams();

     const navigate = useNavigate();

    const nome = searchParams.get("user");

    const [usuario, setUsuario] = useState<Usuario | null>(null);

    const [repos, setRepos] = useState<Repositorio[]>([]);

    const [loading, setLoading] = useState(false);

    const [erro, setErro] = useState("");

    const [repoSelecionado, setRepoSelecionado] = useState<Repositorio | null>(null);



    async function buscarUsuario(usuario: string) {

        try {

            setLoading(true);

            setErro("");

            const respostaUsuario = await fetch(
                `https://api.github.com/users/${usuario}`
            );

            if (!respostaUsuario.ok) {

                throw new Error();

            }

            const dadosUsuario = await respostaUsuario.json();

            const respostaRepos = await fetch(
                `https://api.github.com/users/${usuario}/repos`
            );

            const dadosRepos = await respostaRepos.json();

            setUsuario(dadosUsuario);

            setRepos(dadosRepos);

        }

        catch {

            setErro("Usuário não encontrado");

        }

        finally {

            setLoading(false);

        }

    }



    useEffect(() => {

        if (nome) {

            buscarUsuario(nome);

        }

    }, [nome]);



    return (

    <div className="min-h-screen bg-gray-100">

        <div className="max-w-6xl mx-auto p-6">

            <button
                onClick={() => navigate("/")}
                className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded mb-5"
            >
                ← Voltar
            </button>

            <h1 className="text-3xl font-bold text-center mb-8">

                GitHub Explorer

            </h1>



                {loading && <Loading />}



                {erro && (

                    <p className="text-red-600 text-center">

                        {erro}

                    </p>

                )}



                {usuario && (

                    <PerfilUsuario usuario={usuario} />

                )}



                {repos.length === 0 && !loading && !erro ? (

    <div className="text-center mt-10">

        <h2 className="text-xl font-semibold">

            Nenhum repositório encontrado.

        </h2>

    </div>

) : (

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">

        {repos.map((repo) => (

            <RepoCard
                key={repo.id}
                repo={repo}
                abrirModal={setRepoSelecionado}
            />

        ))}

    </div>

)}



                {repoSelecionado && (

                    <RepoModal

                        repo={repoSelecionado}

                        fechar={() => setRepoSelecionado(null)}

                    />

                )}

            </div>

        </div>

    );

}

export default Perfil;