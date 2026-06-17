import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CriarTarefaDto {
  @IsString()
  @IsNotEmpty({ message: 'O título é obrigatório' })
  titulo: string;

  @IsOptional()
  @IsString()
  descricao?: string;
}
