import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsOptional, IsString } from 'class-validator';

export class CreateAdoptionRequestDto {

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'UUID del usuario',
  })
  @IsUUID()
  userId!: string;


  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440001',
    description: 'UUID del animal',
  })
  @IsUUID()
  animalId!: string;


  @ApiPropertyOptional({
    example: 'Tengo patio grande y experiencia con perros',
    description: 'Mensaje opcional del solicitante',
  })
  @IsOptional()
  @IsString()
  message?: string;
}