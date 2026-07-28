import type { UserRole } from '../../user/enum/userRole';

export type JwtPayload = {
  sub: string;
  email: string;
  role: UserRole;
};
