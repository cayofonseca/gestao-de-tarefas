import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CriarTarefaDto {
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @IsOptional()
  @IsString()
  descricao?: string;
}
