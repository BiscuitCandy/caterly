import { PickType } from '@nestjs/mapped-types';
import { LoginUserDTO } from './loginuser.dto';

import { 
  IsPhoneNumber, 
  IsNotEmpty,
  MaxLength
  } from 'class-validator';

export class PhoneNoLoginUserDTO extends PickType( LoginUserDTO, ['phoneNo', 'password'] as const) {
	
	@IsPhoneNumber('IN', { message: 'Please enter a valid Indian phone number.' })
	@MaxLength(20, { message: 'Phone number cannot exceed 20 characters.' })
	@IsNotEmpty({message: 'Phone number cannot be empty'})
	phoneNo?: string;
}
