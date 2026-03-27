import { 
  IsString,
  IsEmail,
  IsPhoneNumber,
  IsNotEmpty,
  Matches,
  MaxLength,
  MinLength
} from 'class-validator';

export class NewUserDTO {
  
	@IsEmail({}, { message: 'Email is not valid. Please enter a valid email address.' })
	@IsNotEmpty({ message: 'Email is required.' })
	@MaxLength(50, { message: 'Email cannot be longer than 50 characters.' })
	email: string;

	@IsPhoneNumber('IN', { message: 'Phone number must be a valid Indian phone number.' })
	@IsNotEmpty({ message: 'Phone number is required.' })
	@MaxLength(20, { message: 'Phone number cannot exceed 20 characters.' })
	phoneNo: string;

	@IsString({ message: 'First name must be a string.' })
	@IsNotEmpty({ message: 'First name is required.' })
	@MaxLength(50, { message: 'First name cannot be longer than 50 characters.' })
	@MinLength(2, { message: 'First name must be at least 2 characters long.' })
	firstName: string;

	@IsString({ message: 'Last name must be a string.' })
	@IsNotEmpty({ message: 'Last name is required.' })
	@MaxLength(50, { message: 'Last name cannot be longer than 50 characters.' })
	@MinLength(2, { message: 'Last name must be at least 2 characters long.' })
	lastName: string;

	@IsString({ message: 'Password must be a string.' })
	@IsNotEmpty({ message: 'Password is required.' })
	@MaxLength(25, { message: 'Password cannot be longer than 25 characters.' })
	@MinLength(8, { message: 'Password must be at least 8 characters long.' })
	@Matches(/[a-z]/, { message: 'Password must contain at least one lowercase letter.' })
	@Matches(/[A-Z]/, { message: 'Password must contain at least one uppercase letter.' })
	@Matches(/[0-9]/, { message: 'Password must contain at least one number.' })
	@Matches(/[\W_]/, { message: 'Password must contain at least one special character.' })
	password: string;

	@IsString({ message: 'Password confirmation must be a string.' })
	@IsNotEmpty({ message: 'Password confirmation is required.' })
	@MaxLength(25, { message: 'Password confirmation cannot be longer than 25 characters.' })
	@MinLength(8, { message: 'Password confirmation must be at least 8 characters long.' })
	passwordConformation: string;
}
