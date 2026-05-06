import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsIn, IsOptional, IsString } from 'class-validator';

export class FilterAnimalDto {
  @ApiPropertyOptional({
    example: 'perro',
    description: 'Filtra por especie del animal',
  })
  @IsOptional()
  @IsString()
  especie?: string;

  @ApiPropertyOptional({
    example: 'disponible',
    enum: ['disponible', 'adoptado'],
    description: 'Filtra por estado del animal',
  })
  @IsOptional()
  @IsIn(['disponible', 'adoptado'])
  estado?: string;
}
