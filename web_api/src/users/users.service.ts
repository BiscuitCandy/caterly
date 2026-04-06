import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NewUserDTO } from './dto/newuser.dto';
// import { LoginUserDTO } from './dto/loginuser.dto';
// import { EmailLoginUserDTO } from './dto/emailloginuser.dto';
// import { PhoneNoLoginUserDTO } from './dto/phonenologinuser.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    try {
      const users = await this.prisma.user.findMany();
      return { status: true, message: 'Users retrieved successfully', data: users };
    } catch (error) {
      console.error('Error fetching all users:', error);
      return { status: false, message: 'An error occurred while fetching users' };
    }
  }

  async findById(id: string) {
    try {
      return await this.prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phoneNo: true,
          hashWord: true,
          role: true,
        },
      });
    } catch (error) {
      console.error('Error finding user by email:', error);
      return null; // Return null on error, handled in the calling function
    }
  }

  async findByEmail(email: string) {
    try {
      return await this.prisma.user.findUnique({
        where: { email },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phoneNo: true,
          hashWord: true,
          role: true,
        },
      });
    } catch (error) {
      console.error('Error finding user by email:', error);
      return null; // Return null on error, handled in the calling function
    }
  }

  async findByPhoneNo(phoneNo: string) {
    try {
      return await this.prisma.user.findUnique({
        where: { phoneNo },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          phoneNo: true,
          hashWord: true,
          role: true,
        },
      });
    } catch (error) {
      console.error('Error finding user by phone number:', error);
      return null; // Return null on error, handled in the calling function
    }
  }

  // Validate if passwords match
  async validatePassword(password: string, passwordConfirmation: string): Promise<boolean> {
    return password === passwordConfirmation;
  }

  // Register user
  async registerUser(data: NewUserDTO) {
    try {
      const passwordCheck = await this.validatePassword(data.password, data.passwordConformation);
      if (!passwordCheck) {
        console.log('User registration FAILED: Password Confirmation Failed');
        return {
          status: false,
          email: data.email,
          message: 'Password confirmation failed',
        };
      }

      // Check if user already exists
      const isExisting = await this.findByEmail(data.email);
      if (isExisting) {
        console.log('User registration FAILED: Existing User');
        return {
          status: false,
          email: data.email,
          message: 'User already exists',
        };
      }

      // Hash password before saving
      const hashedPassword = await bcrypt.hash(data.password, 10);

      // Create user
      const user = await this.prisma.user.create({
        data: {
          email: data.email,
          phoneNo: data.phoneNo,
          firstName: data.firstName,
          lastName: data.lastName,
          hashWord: hashedPassword, // Save hashed password
        },
      });

      console.log('User registration SUCCESS');
      return {
        status: true,
        email: data.email,
        message: 'New User Registered',
      };
    } catch (error) {
      console.error('Error during user registration:', error);
      return {
        status: false,
        email: data.email,
        message: error.message,
      };
    }
  }

  /* // Email login handler
  async emailLogin(loginData: EmailLoginUserDTO) {
    try {
      const user = await this.findByEmail(loginData.email);
      if (!user) {
        return {
          status: false,
          email: loginData.email,
          message: 'User not found',
        };
      }

      // Compare password with hashed password in DB
      const isPasswordValid = await bcrypt.compare(loginData.password, user.hashWord);
      if (!isPasswordValid) {
        return {
          status: false,
          email: loginData.email,
          message: 'Invalid password',
        };
      }

      return {
        status: true,
        email: loginData.email,
        message: 'Login successful',
      };
    } catch (error) {
      console.error('Error during email login:', error);
      return {
        status: false,
        email: loginData.email,
        message: 'An error occurred during login',
      };
    }
  }

  // Phone number login handler
  async phoneNoLogin(loginData: PhoneNoLoginUserDTO) {
    try {
      const user = await this.findByPhoneNo(loginData.phoneNo);
      if (!user) {
        return {
          status: false,
          phoneNo: loginData.phoneNo,
          message: 'User not found',
        };
      }

      // Compare password with hashed password in DB
      const isPasswordValid = await bcrypt.compare(loginData.password, user.hashWord);
      if (!isPasswordValid) {
        return {
          status: false,
          phoneNo: loginData.phoneNo,
          message: 'Invalid password',
        };
      }

      return {
        status: true,
        phoneNo: loginData.phoneNo,
        message: 'Login successful',
      };
    } catch (error) {
      console.error('Error during phone number login:', error);
      return {
        status: false,
        phoneNo: loginData.phoneNo,
        message: 'An error occurred during login',
      };
    }
  }

  // Unified login function
  async loginUser(loginData: LoginUserDTO) {
    try {
      if (loginData.isEmail) {
        return await this.emailLogin({
          email: loginData.email,
          password: loginData.password,
        });
      } else {
        return await this.phoneNoLogin({
          phoneNo: loginData.phoneNo,
          password: loginData.password,
        });
      }
    } catch (error) {
      console.error('Error during login process:', error);
      return {
        status: false,
        email: loginData.isEmail ? loginData.email : loginData.phoneNo,
        message: 'An error occurred during login',
      };
    }
  } */
}
