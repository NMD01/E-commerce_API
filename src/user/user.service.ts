import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/request/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entity/user.entity';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { UpdatePatchUserDto } from './dto/request/update-patch-user.dto';
import { HashinService } from '../common/hashing/hashing.service';
import { UserRole } from './enum/userRole';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly hashingService: HashinService,
  ) {}

  // METODO PARA VERIFICAR O ROLE DO USER
  private verifyRole(id: string, currentUser: UserEntity): void {
    if (currentUser.role !== UserRole.ADMIN && currentUser.id !== id) {
      throw new ForbiddenException(
        'Você não tem permissão para acessar este usuário.',
      );
    }
  }

  //METODO PARA ENCONTRAR O USER PELO ID
  async findUserById(id: string): Promise<UserEntity> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('Usuário não encontrado');
    }

    return user;
  }

  //ENCONTRAR O USER PELO EMAIL (usado para fazer login)
  async findByEmail(email: string) {
    return this.userRepository.findOneBy({ email });
  }

  //SALVAR USER (usado para fazer login)
  async save(user: UserEntity) {
    return this.userRepository.save(user);
  }

  //CRIAR USER
  async create(data: CreateUserDto) {
    const email = await this.findByEmail(data.email);

    const hashingPassword = await this.hashingService.hash(data.password);

    if (email) throw new ConflictException('Email já cadastrado');
    return this.userRepository.save({ ...data, password: hashingPassword });
  }

  //LISTAR TODOS USERS
  async findAll() {
    return this.userRepository.find();
  }

  //LISTAR UM USER PELO ID
  async findOne(id: string, currentUser: UserEntity) {
    this.verifyRole(id, currentUser);

    return this.findUserById(id);
  }

  //ATUALIZAÇÃO COMPLETA
  async update(
    id: string,
    updateUserDto: UpdateUserDto,
    currentUser: UserEntity,
  ) {
    this.verifyRole(id, currentUser);

    const user = await this.findUserById(id);

    if (updateUserDto.email && updateUserDto.email !== user.email) {
      const emailAlreadyExists = await this.findByEmail(updateUserDto.email);

      if (emailAlreadyExists) {
        throw new ConflictException('Email já cadastrado');
      }
    }

    if (updateUserDto.password) {
      updateUserDto.password = await this.hashingService.hash(
        updateUserDto.password,
      );
    }

    Object.assign(user, updateUserDto);

    return this.userRepository.save(user);
  }

  //ATUALIZAÇÃO PARCIAL
  async updatePatch(
    id: string,
    updatePatchUserDto: UpdatePatchUserDto,
    currentUser: UserEntity,
  ) {
    this.verifyRole(id, currentUser);

    const user = await this.findUserById(id);

    if (updatePatchUserDto.email && updatePatchUserDto.email !== user.email) {
      const emailAlreadyExists = await this.findByEmail(
        updatePatchUserDto.email,
      );

      if (emailAlreadyExists) {
        throw new ConflictException('Email já cadastrado');
      }
    }

    if (updatePatchUserDto.password) {
      updatePatchUserDto.password = await this.hashingService.hash(
        updatePatchUserDto.password,
      );
    }

    Object.assign(user, updatePatchUserDto);

    return this.userRepository.save(user);
  }

  // METODO PARA ALTERAR O ROLE DO USER
  async updateRole(id: string, role: UserRole) {
    const user = await this.findUserById(id);

    user.role = role;

    return this.userRepository.save(user);
  }

  //DELETAR USER
  async remove(id: string, currentUser: UserEntity) {
    this.verifyRole(id, currentUser);
    const user = await this.findUserById(id);

    return await this.userRepository.remove(user);
  }
}
