import Saudacao from './typescript/components/Saudacao'
import Usuario from './typescript/components/Usuario'

const App = () => {
    return(
        <>
            <Saudacao />
            <Usuario nome="mauricio" idade={36} email='mauricio@email.com'/>
            <Usuario nome="joao" idade={16}/>    
            <Usuario nome="rafael" idade={55}/>          
        </>
    );
};

export default App;