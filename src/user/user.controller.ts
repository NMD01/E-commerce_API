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
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';

import { UserService } from './user.service';
import { CreateUserDto } from './dto/request/create-user.dto';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { UpdatePatchUserDto } from './dto/request/update-patch-user.dto';
import { ApiOperation, ApiResponse, ApiParam, ApiBody } from '@nestjs/swagger';
import { UserResponseDto } from './dto/response/response-user.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { UserEntity } from './entity/user.entity';
import { UpdateRoleDto } from '../auth/dto/request/update-role.dto';
import { UserRole } from './enum/userRole';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  //CRIAR USER
  @Post()
  @ApiOperation({
    summary: 'Criar usuário',
    description: 'Cria um novo usuário.',
  })
  @ApiBody({
    type: CreateUserDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Usuário criado com sucesso.',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos.',
  })
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  //LISTAR TODOS USERS

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @Get()
  @ApiOperation({
    summary: 'Listar usuários',
    description: 'Listar todos os usuários.',
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuários.',
    type: [UserResponseDto],
  })
  findAll() {
    return this.userService.findAll();
  }

  //LISTAR UM USER PELO ID
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Listar um usuário',
    description: 'Listar um usuário utlizando o id.',
  })
  @ApiParam({
    name: 'id',
    example: 'uuid',
  })
  @ApiResponse({
    status: 200,
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado.',
  })
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: UserEntity,
  ) {
    return this.userService.findOne(id, currentUser);
  }

  //ATUALIZAÇÃO COMPLETA
  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Atualizar usuário completo',
    description: 'Atualiza o',
  })
  @ApiBody({
    type: UpdateUserDto,
  })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: UserEntity,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return this.userService.update(id, updateUserDto, currentUser);
  }

  //ATUALIZAÇÃO PARCIAL
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @ApiOperation({
    summary: 'Atualizar usuário parcialmente',
    description: 'Atualiza o',
  })
  @ApiBody({
    type: UpdatePatchUserDto,
  })
  updatePatch(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updatePatchUserDto: UpdatePatchUserDto,
    @CurrentUser() currentUser: UserEntity,
  ) {
    return this.userService.updatePatch(id, updatePatchUserDto, currentUser);
  }

  ///////////////////////////////////
  @Patch(':id/role')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiOperation({
    summary: 'Alterar cargo do usuário',
  })
  @ApiBody({
    type: UpdateRoleDto,
  })
  updateRole(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRoleDto,
  ) {
    return this.userService.updateRole(id, dto.role);
  }

  //DELETAR USER
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({
    summary: 'Deleta usuário',
    description: 'Detela usuário utilizando o id',
  })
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
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() currentUser: UserEntity,
  ) {
    const result = await this.userService.remove(id, currentUser);

    console.log(result);

    return result;
  }
}
