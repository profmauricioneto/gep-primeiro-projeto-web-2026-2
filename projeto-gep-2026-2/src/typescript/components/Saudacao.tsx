import "./Saudacao.css";

const Saudacao = () => {

    const nome = "mauricio";

    return (
        <>
            <h2 className="mensagem">Hello World from React - {nome.toUpperCase()}</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Veniam delectus architecto omnis similique non ipsum quae tempore voluptatem consequuntur dolorum minus doloribus aperiam aut, molestias dolores debitis eveniet officiis rerum!</p>
        </>
    );
};

export default Saudacao;