import { PartialType } from '@nestjs/mapped-types';
import { NewUserDTO } from './newuser.dto';

export class UpdateUserDTO extends PartialType(NewUserDTO){
	
}
