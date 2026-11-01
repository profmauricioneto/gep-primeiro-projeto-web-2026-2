interface cardUsuario {
    nome: string;
    idade: number;
    email?: string;
};

const Usuario = (props: cardUsuario) => {
    const anoNascimento: number = new Date().getFullYear() - props.idade;

    return(
        <>
            <h4>Nome: {props.nome.toUpperCase()}</h4>
            <h4>Idade: {props.idade}</h4>
            <h4>Ano de Nascimento: {anoNascimento}</h4>
            <p>Email do usuario: {(props.email === undefined) ? "Nao Informado pelo Usuario" : props.email}</p>
        </>
    );
};

export default Usuario;

// let props = { nome: "...", idade: 12 }