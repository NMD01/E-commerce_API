import { Module } from '@nestjs/common';
import { HashinService } from './hashing/hashing.service';
import { BcryptHashingService } from './hashing/bcrypt-hashing.service';

@Module({
  providers: [{ provide: HashinService, useClass: BcryptHashingService }],
  exports: [HashinService],
})
export class CommonModule {}
