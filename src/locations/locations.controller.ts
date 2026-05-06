import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
} from '@nestjs/common';

import { LocationsService } from './locations.service';
import { CreateLocationDto } from './dto/create-location.dto';
import { UpdateLocationDto } from './dto/update-location.dto';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Locations')
@Controller('locations')
export class LocationsController {
  constructor(
    private readonly locationsService: LocationsService,
  ) {}

  @ApiOperation({ summary: 'Crear una ubicación o refugio' })
  @ApiResponse({ status: 201, description: 'Ubicación creada correctamente' })
  @Post()
  create(@Body() dto: CreateLocationDto) {
    return this.locationsService.create(dto);
  }

  @ApiOperation({ summary: 'Listar todas las ubicaciones' })
  @ApiResponse({ status: 200, description: 'Lista de ubicaciones obtenida correctamente' })
  @Get()
  findAll() {
    return this.locationsService.findAll();
  }

  @ApiOperation({ summary: 'Obtener una ubicación por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID de la ubicación',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({ status: 200, description: 'Ubicación encontrada' })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.locationsService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualizar una ubicación' })
  @ApiParam({
    name: 'id',
    description: 'UUID de la ubicación',
  })
  @ApiResponse({ status: 200, description: 'Ubicación actualizada correctamente' })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateLocationDto,
  ) {
    return this.locationsService.update(id, dto);
  }

  @ApiOperation({ summary: 'Eliminar una ubicación' })
  @ApiParam({
    name: 'id',
    description: 'UUID de la ubicación',
  })
  @ApiResponse({ status: 200, description: 'Ubicación eliminada correctamente' })
  @ApiResponse({ status: 404, description: 'Ubicación no encontrada' })
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.locationsService.remove(id);
  }
}