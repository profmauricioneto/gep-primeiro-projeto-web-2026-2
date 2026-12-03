import { useState, type ChangeEvent} from "react";

function Formulario() {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [erro, setErro] = useState("");

    const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
        const {name, value} = e.target;
        if (name === "nome") setNome(value);
        else if (name === "email") setEmail(value);
    }

    const sendInfo = () => {
        setErro("");
        if (!nome || !email) {
            setErro("Error ao enviar os dados!");
        } else {
            console.log(`Dados enviados: {"nome": ${nome}, "email": ${email}}`);
            setNome("");
            setEmail("");
        }
    }


    return (
        <>
            <div>
                <label>Nome Completo</label> <br />
                <input type="text"
                    name="nome"
                    value={nome}
                    placeholder="ex: mauricio..."
                    onChange={handleInput}
                /> 
            </div>

            <div>
                <label>Email</label><br />
                <input type="email"
                    name="email"
                    value={email}
                    placeholder="ex: email@provedor.com"
                    onChange={handleInput}    
                />
            </div>

            <button onClick={sendInfo}>Enviar</button>

            <p>{erro && <p>{erro}</p>}</p>
        </>
    )
}

export default Formulario;