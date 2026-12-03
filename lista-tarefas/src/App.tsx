import { type Tarefa } from "./types/types";
import Cabecalho from "./components/Cabecalho";
import ListaTarefas from "./components/ListaTarefas";

const listaTarefas: Tarefa[] = [
  { id: 1, texto: "Estudar typescript", concluido: true },
  { id: 2, texto: "Estudar javascript", concluido: false },
  { id: 3, texto: "Estudar react", concluido: false },
  { id: 4, texto: "Estudar git básico", concluido: true },
];

function App() {
  return (
    <>
      <Cabecalho />
      <ListaTarefas tarefas={listaTarefas} />
    </>
  );
}

export default App;
