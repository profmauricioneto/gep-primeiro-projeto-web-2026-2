import { type Tarefa } from "../types/types.ts";

interface ItemTarefaProps {
  tarefa: Tarefa;
}

function ItemTarefa({ tarefa }: ItemTarefaProps) {
  return (
    <li>
      <span>{tarefa.texto}</span>
    </li>
  );
}

export default ItemTarefa;
