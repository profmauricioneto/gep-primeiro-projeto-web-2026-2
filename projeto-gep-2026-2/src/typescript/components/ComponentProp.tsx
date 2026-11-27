function ComponentProp() {
    let contador = 0;
    console.log(contador);
    
    return(
        <>
            <h2>Contagem de Cliques!!</h2>
            <button onClick={() => contador++}>Clique Aqui!</button>
            <h2>{contador}</h2>
        </>
    )
}

export default ComponentProp;