import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  
  @ApiProperty({
    example: 'Juan Pérez',
    description: 'Nombre completo del usuario',
  })
  @IsString()
  name!: string;

  
  @ApiProperty({
    example: 'juan@email.com',
    description: 'Correo electrónico del usuario',
  })
  @IsEmail()
  email!: string;

  
  @ApiPropertyOptional({
    example: '+57 3001234567',
    description: 'Número telefónico del usuario',
  })
  @IsOptional()
  @IsString()
  phone?: string;
}