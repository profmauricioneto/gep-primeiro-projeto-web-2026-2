export interface Tarefa {
  id: number;
  texto: string;
  concluido: boolean;
}

export type Filtro = "todas" | "ativas" | "concluidas";
