// import Saudacao from './typescript/components/Saudacao'
// import {Usuario, type cardUsuario} from './typescript/components/Usuario'
// import ComponentProp from "./typescript/components/ComponentProp";
import Counter from "./typescript/components/Counter";

const App = () => {

    // const usuarios: cardUsuario[] = [
    //     {nome: 'Mauricio', idade: 36, email: 'mauricio@email.com', estaAtivo: 'ativo'},
    //     {nome: 'Rafael', idade: 14, email: 'rafael@email.com', estaAtivo: 'inativo'},
    //     {nome: 'Joao', idade: 56, email: 'joao@email.com', estaAtivo: 'ativo'},
    //     {nome: 'Alexandre', idade: 35, email: 'alexandre@email.com', estaAtivo: 'cancelado'},
    //     {nome: 'Isaias', idade: 70, email: 'isaias@email.com', estaAtivo: 'ativo'},
    //     {nome: 'Astolfo', idade: 90, email: 'astolfo@email.com', estaAtivo: 'cancelado'},
    //     {nome: 'Zacarias', idade: 30, email: 'zaca@email.com', estaAtivo: 'ativo'},
    //     {nome: 'Zacarias', idade: 30, email: 'zaca@email.com', estaAtivo: 'ativo'},
    //     {nome: 'Zacarias', idade: 30, email: 'zaca@email.com', estaAtivo: 'ativo'},
    //     {nome: 'Zacarias', idade: 30, email: 'zaca@email.com', estaAtivo: 'ativo'},
    // ]

    return(
        <>
            <Counter />
            {/* <ComponentProp /> */}
            {/* <Saudacao />
            {usuarios.map((u, index) => (
                <div>
                    <Usuario key={index} nome={u.nome} idade={u.idade} email={u.email} estaAtivo={u.estaAtivo} />
                </div>
            ))} */}

            {/* <Usuario nome="mauricio" idade={36} email='mauricio@email.com' estaAtivo='ativo'/>
            <Usuario nome="joao" idade={16}/>    
            <Usuario nome="rafael" idade={55}/>
            <Usuario nome="astolfo" idade={90}/>           */}
        </>
    );
};

export default App;