import { useState } from "react";

function Counter() {

    const [count, setCount] = useState(0);

    function handleCount() {
        setCount(count + 1);
    }

    return(
        <>
            <h2>Contador de Cliques!</h2>
            <button onClick={handleCount}>Clique aqui!</button>
            <h2>{count}</h2>
        </>
    );
}

export default Counter;