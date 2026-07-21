import { HashinService } from './hashing.service';
import * as bcrypt from 'bcrypt';

export class BcryptHashingService extends HashinService {
  async hash(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    return hash;
  }
  async compare(password: string, hash: string): Promise<boolean> {
    const compare = await bcrypt.compare(password, hash);
    return compare;
  }
}
