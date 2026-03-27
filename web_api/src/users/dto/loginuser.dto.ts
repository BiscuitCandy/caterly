import { 
  IsString, 
  IsNotEmpty, 
  IsEmail, 
  IsPhoneNumber, 
  IsBoolean, 
  MaxLength, 
  MinLength, 
  IsOptional, 
  ValidateIf 
} from 'class-validator';

export class LoginUserDTO {
  
	@MaxLength(30, { message: 'Email cannot be longer than 30 characters.' })
	@IsOptional()
	email?: string;

	@MaxLength(20, { message: 'Phone number cannot exceed 20 characters.' })
	@IsOptional()
	phoneNo?: string;

	@IsString({ message: 'Password must be a string.' })
	@MinLength(8, { message: 'Password must be at least 8 characters long.' })
	@MaxLength(25, { message: 'Password cannot be longer than 25 characters.' })
	@IsNotEmpty({ message: 'Password is required.' })
	password: string;

	@IsBoolean({ message: 'isEmail must be a boolean value.' })
	@IsNotEmpty({ message: 'isEmail cannot be empty.' })
	isEmail: boolean;
}
