import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './entity/user.entity';
import { Repository } from 'typeorm';
import { UpdateUserDto } from './dto/update-user.dto';
import { UpdatePatchUserDto } from './dto/update-patch-user.dto';
import { HashinService } from '../common/hashing/hashing.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly hashingService: HashinService,
  ) {}

  //METODO PRIVADO PARA ENCONTRAR O USER PELO ID
  private async findUserById(id: string): Promise<UserEntity> {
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
  async findOne(id: string) {
    return this.findUserById(id);
  }

  //ATUALIZAÇÃO COMPLETA
  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findUserById(id);

    user.name = updateUserDto.name;
    user.email = updateUserDto.email;
    user.password = updateUserDto.password;

    return this.userRepository.save(user);
  }

  //ATUALIZAÇÃO PARCIAL
  async updatePatch(id: string, updatePatchUserDto: UpdatePatchUserDto) {
    const user = await this.findUserById(id);

    Object.assign(user, updatePatchUserDto);

    return this.userRepository.save(user);
  }

  //DELETAR USER
  async remove(id: string) {
    const user = await this.findUserById(id);

    await this.userRepository.remove(user);

    return {
      message: 'Usuário removido com sucesso.',
    };
  }
}
