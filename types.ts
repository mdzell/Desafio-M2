export interface Usuario {
    login: string;
    name: string;
    avatar_url: string;
    bio: string;
}

export interface Repositorio {
    id: number;
    name: string;
    description: string;
    html_url: string;
    language: string;
    visibility: string;
}