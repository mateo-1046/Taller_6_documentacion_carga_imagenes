import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsInt, Min, IsString, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class QueryAnimalsDto {
  
  @ApiPropertyOptional({
    example: 1,
    description: 'Número de página',
    default: 1,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  
  @ApiPropertyOptional({
    example: 10,
    description: 'Cantidad de resultados por página',
    default: 10,
    minimum: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number;

  
  @ApiPropertyOptional({
    example: 'perro',
    description: 'Filtrar animales por especie',
  })
  @IsOptional()
  @IsString()
  especie?: string;

  
  @ApiPropertyOptional({
    example: 'disponible',
    enum: ['disponible', 'adoptado'],
    description: 'Filtrar por estado del animal',
  })
  @IsOptional()
  @IsIn(['disponible', 'adoptado'])
  estado?: string;
}