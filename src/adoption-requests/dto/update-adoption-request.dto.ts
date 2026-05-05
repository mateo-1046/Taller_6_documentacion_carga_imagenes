import { IsIn } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class UpdateAdoptionRequestDto {
  @ApiProperty({
    example: 'aprobada',
    enum: ['aprobada', 'rechazada'],
    description: 'Nuevo estado de la solicitud',
  })

  @IsIn(['aprobada', 'rechazada'])
  status!: string;
}
