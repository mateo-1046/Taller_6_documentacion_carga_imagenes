import {
  IsEmail,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  IsUUID,
  Min,
  MinLength,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateAnimalDto {

  @ApiProperty({
    example: 'Luna',
    description: 'Nombre del animal',
  })
  @IsString()
  nombre!: string;


  @ApiProperty({
    example: 'perro',
    description: 'Especie del animal',
  })
  @IsString()
  especie!: string;


  @ApiProperty({
    example: 18,
    description: 'Edad del animal en meses',
  })
  @IsInt()
  @Min(0)
  edad!: number;


  @ApiPropertyOptional({
    example: 'Labrador dorada, muy activa y cariñosa',
    description: 'Descripción del animal',
  })
  @IsOptional()
  @IsString()
  @MinLength(10)
  descripcion?: string;


  @ApiPropertyOptional({
    example: 'disponible',
    enum: ['disponible', 'adoptado'],
    default: 'disponible',
    description: 'Estado del animal',
  })
  @IsOptional()
  @IsIn(['disponible', 'adoptado'])
  estado?: string;


  @ApiPropertyOptional({
    example: 'https://cloudinary.com/imagen.jpg',
    description: 'URL de la imagen del animal',
  })
  @IsOptional()
  @IsString()
  imagen?: string;


  @ApiProperty({
    example: 'contacto@refugio.com',
    description: 'Correo de contacto',
  })
  @IsEmail()
  contacto!: string;


  @ApiPropertyOptional({
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    description: 'UUID de la ubicación',
  })
  @IsOptional()
  @IsUUID()
  locationId?: string;


  @ApiPropertyOptional({
    example: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
    description: 'UUID del usuario que registró el animal',
  })
  @IsOptional()
  @IsUUID()
  registeredById?: string;
}