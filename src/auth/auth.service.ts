import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/request/login.dto';
import { UserService } from '../user/user.service';
import { HashinService } from '../common/hashing/hashing.service';
import { JwtPayload } from './types/jwt-payloads.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly userService: UserService,
    private readonly hashingService: HashinService,
  ) {}

  async login(login: LoginDto) {
    const err = new UnauthorizedException('email ou senha invalidos');

    //verificar se o email existe
    const user = await this.userService.findByEmail(login.email);
    if (!user) throw err;

    //comparar a senha como hashingService
    const verifPassword = await this.hashingService.compare(
      login.password,
      user.password,
    );
    if (!verifPassword) throw err;

    //retornar o tokken
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };
    const acessToken = await this.jwtService.signAsync(payload);
    user.forcedLogout = false;
    await this.userService.save(user);
    return { acessToken };
  }
}
