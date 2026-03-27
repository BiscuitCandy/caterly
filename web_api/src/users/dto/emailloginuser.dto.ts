import { PickType } from '@nestjs/mapped-types';
import { LoginUserDTO } from './loginuser.dto';

import { 
  IsEmail,
  IsNotEmpty,
  MaxLength
  } from 'class-validator';
  
 
 export class EmailLoginUserDTO extends PickType(LoginUserDTO, ['email', 'password'] as const) {
 	
 	@IsEmail({}, { message: 'Please enter a valid email address.' })
	@MaxLength(30, { message: 'Email cannot be longer than 30 characters.' })
	@IsNotEmpty()
	email: string;
 }
