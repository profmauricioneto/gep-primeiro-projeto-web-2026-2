export interface cardUsuario {
    nome: string;
    idade: number;
    email?: string;
    estaAtivo?: "ativo" | "inativo" | "cancelado";
};

export const Usuario = ({nome, idade, email, estaAtivo}: cardUsuario) => {
    const anoNascimento: number = new Date().getFullYear() - idade;

    return(
        <>
            <h4>Nome: {nome.toUpperCase()}</h4>
            <h4>Idade: {idade}</h4>
            <h4>Ano de Nascimento: {anoNascimento}</h4>
            <p>Email do usuario: {(email === undefined) ? "Nao Informado pelo Usuario" : email}</p>
            <p>Estado: {estaAtivo}</p>
        </>
    );
};


// let props = { nome: "...", idade: 12 }