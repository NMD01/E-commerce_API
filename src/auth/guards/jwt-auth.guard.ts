import { UnauthorizedException } from '@nestjs/common';
import type { ExecutionContext } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

export class JwtAuthGuard extends AuthGuard('jwt') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  override handleRequest<TUser = any>(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    err: any,
    user: TUser,
    info: Error | undefined,
    context: ExecutionContext,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    status?: any,
  ): TUser {
    if (err || !user) {
      let message = 'Você precisa fazer login.';

      if (info?.message === 'jwt expired') {
        message = 'Seu token expirou. Faça login novamente.';
      }

      if (info?.message === 'invalid token') {
        message = 'Token de autenticação inválido.';
      }

      throw new UnauthorizedException(message);
    }

    return super.handleRequest(err, user, info, context, status);
  }
}
