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

import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

import {
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
  ) {}

  @ApiOperation({ summary: 'Crear un usuario' })
  @ApiResponse({ status: 201, description: 'Usuario creado correctamente' })
  @ApiResponse({ status: 409, description: 'El email ya está registrado' })
  @Post()
  create(@Body() dto: CreateUserDto) {
    return this.usersService.create(dto);
  }

  @ApiOperation({ summary: 'Listar todos los usuarios' })
  @ApiResponse({ status: 200, description: 'Lista de usuarios obtenida correctamente' })
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @ApiOperation({ summary: 'Obtener un usuario por ID' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({ status: 200, description: 'Usuario encontrado' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.findOne(id);
  }

  @ApiOperation({ summary: 'Actualizar un usuario' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
  })
  @ApiResponse({ status: 200, description: 'Usuario actualizado correctamente' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUserDto,
  ) {
    return this.usersService.update(id, dto);
  }

  @ApiOperation({ summary: 'Eliminar un usuario' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
  })
  @ApiResponse({ status: 200, description: 'Usuario eliminado correctamente' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Delete(':id')
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.remove(id);
  }

  // ─── Favoritos (ManyToMany) ───────────────────────

  @ApiOperation({ summary: 'Agregar un animal a favoritos' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
  })
  @ApiParam({
    name: 'animalId',
    description: 'UUID del animal',
  })
  @ApiResponse({ status: 200, description: 'Animal agregado a favoritos' })
  @ApiResponse({ status: 404, description: 'Usuario o animal no encontrado' })
  @Post(':id/favorites/:animalId')
  addFavorite(
    @Param('id', ParseUUIDPipe) userId: string,
    @Param('animalId', ParseUUIDPipe) animalId: string,
  ) {
    return this.usersService.addFavorite(userId, animalId);
  }

  @ApiOperation({ summary: 'Obtener favoritos de un usuario' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
  })
  @ApiResponse({ status: 200, description: 'Lista de favoritos obtenida correctamente' })
  @ApiResponse({ status: 404, description: 'Usuario no encontrado' })
  @Get(':id/favorites')
  getFavorites(@Param('id', ParseUUIDPipe) id: string) {
    return this.usersService.getFavorites(id);
  }

  @ApiOperation({ summary: 'Eliminar un animal de favoritos' })
  @ApiParam({
    name: 'id',
    description: 'UUID del usuario',
  })
  @ApiParam({
    name: 'animalId',
    description: 'UUID del animal',
  })
  @ApiResponse({ status: 200, description: 'Animal eliminado de favoritos' })
  @ApiResponse({ status: 404, description: 'Usuario o animal no encontrado' })
  @Delete(':id/favorites/:animalId')
  removeFavorite(
    @Param('id', ParseUUIDPipe) userId: string,
    @Param('animalId', ParseUUIDPipe) animalId: string,
  ) {
    return this.usersService.removeFavorite(userId, animalId);
  }
}