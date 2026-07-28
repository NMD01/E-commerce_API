import type { UserEntity } from '../../user/entity/user.entity';

export interface AuthenticatedRequest extends Request {
  user: UserEntity;
}
