import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  Put,
  Patch,
  Delete,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePatchUserDto } from './dto/update-patch-user.dto';
import { ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { UserEntity } from '../entity/user.entity';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  //CRIAR USER
  @Post()
  @ApiOperation({
    summary: 'Criar usuário',
    description: 'Cria um novo usuário no sistema',
  })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Usuário criado com sucesso',
    type: UserEntity,
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Dados inválidos ou email já cadastrado',
  })
  @ApiBody({ type: CreateUserDto })
  create(@Body() createUserDto: CreateUserDto) {
    console.log('user controller');
    return this.userService.create(createUserDto);
  }

  //LISTAR TODOS USERS
  @Get()
  @ApiOperation({
    summary: 'Listar todos os usuários',
    description: 'Retorna uma lista com todos os usuários cadastrados',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lista retornada com sucesso',
    type: [UserEntity],
  })
  findAll() {
    return this.userService.findAll();
  }

  //LISTAR UM USER PELO ID
  @Get(':id')
  @ApiOperation({
    summary: 'Buscar usuário por ID',
    description: 'Retorna um usuário específico pelo seu UUID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do usuário (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Usuário encontrado com sucesso',
    type: UserEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Usuário não encontrado',
  })
  @ApiBody({ type: UpdateUserDto })
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  //ATUALIZAÇÃO COMPLETA
  @Put(':id')
  @ApiOperation({
    summary: 'Atualizar usuário (completo)',
    description: 'Atualiza todos os campos do usuário',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do usuário (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Usuário atualizado com sucesso',
    type: UserEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Usuário não encontrado',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Dados inválidos',
  })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  //ATUALIZAÇÃO PARCIAL
  @Patch(':id')
  @ApiOperation({
    summary: 'Atualizar usuário (parcial)',
    description: 'Atualiza apenas os campos enviados do usuário',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do usuário (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Usuário atualizado com sucesso',
    type: UserEntity,
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Usuário não encontrado',
  })
  @ApiBody({ type: UpdatePatchUserDto })
  updatePatch(
    @Param('id') id: string,
    @Body() updatePatchUserDto: UpdatePatchUserDto,
  ) {
    return this.userService.updatePatch(id, updatePatchUserDto);
  }

  //DELETAR USER
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Deletar usuário',
    description: 'Remove um usuário do sistema pelo ID',
  })
  @ApiParam({
    name: 'id',
    description: 'ID do usuário (UUID)',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Usuário deletado com sucesso',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Usuário não encontrado',
  })
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
