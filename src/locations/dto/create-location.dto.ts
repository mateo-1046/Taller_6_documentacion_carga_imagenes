import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateLocationDto {
  
  @ApiProperty({
    example: 'Refugio Patitas Felices prueba',
    description: 'Nombre del refugio o ubicación',
  })
  @IsString()
  name!: string;

  
  @ApiProperty({
    example: 'Bogotá',
    description: 'Ciudad donde se encuentra la ubicación',
  })
  @IsString()
  city!: string;

  
  @ApiProperty({
    example: 'Calle 123 #45-67',
    description: 'Dirección de la ubicación',
  })
  @IsString()
  address!: string;

  
  @ApiPropertyOptional({
    example: '+57 3001234567',
    description: 'Número telefónico de contacto',
  })
  @IsOptional()
  @IsString()
  phone?: string;
}