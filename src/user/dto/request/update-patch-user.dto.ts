import { PartialType } from '@nestjs/swagger';
import { UpdateUserDto } from './update-user.dto';

export class UpdatePatchUserDto extends PartialType(UpdateUserDto) {}
