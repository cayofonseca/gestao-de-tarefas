import { Usuario } from '../entities/usuario.entity';

export interface IUsuarioRepository {
  buscarPorEmail(email: string): Promise<Usuario | null>;
  salvar(usuario: Usuario): Promise<void>;
}
