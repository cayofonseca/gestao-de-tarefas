import { Tarefa } from '../entities/tarefa.entity';

export interface TarefaRepositoryInterface {
  buscarPorId(id: string): Promise<Tarefa | null>;
  salvar(tarefa: Tarefa): Promise<void>;
  listarPorUsuarioId(usuarioId: string): Promise<Tarefa[]>;
}
