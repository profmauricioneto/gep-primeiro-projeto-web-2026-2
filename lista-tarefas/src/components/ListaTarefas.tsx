import { type Tarefa } from "../types";
import ItemTarefa from "./ItemTarefa";

interface ListaTarefaProps {
  tarefas: Tarefa[];
}

function ListaTarefas({ tarefas }: ListaTarefaProps) {
  return (
    <ul>
      {tarefas.map((t) => (
        <ItemTarefa key={t.id} tarefa={t} />
      ))}
    </ul>
  );
}

export default ListaTarefas;
