import { useState } from "react";

function Contador() {

    const [cont, setCont] = useState(0);

    const contabilizarClique = () => setCont(cont + 1);

    return(
        <>
            <h2>Clique para Contabilizar!</h2>
            <button onClick={contabilizarClique}>Clique Aqui!</button>
            <h3>Contagem de Cliques: {cont}</h3>
        </>
    );
};
 
export default Contador;