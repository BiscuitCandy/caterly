import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NewUserDTO } from './dto/newuser.dto'; 


@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany();
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      select: {
        firstName: true,
        lastName: true,
        phoneNo: true,
        hashWord: true,
      },
    });
  }

  async addNewUser(data: NewUserDTO) {
    const user = await this.prisma.user.create({
      data: {
        email: data.email,
        phoneNo: data.phoneNo,
        firstName: data.firstName,
        lastName: data.lastName,
        hashWord: data.hashWord,
      },
    });
    
    console.log('created user');

    return user;
  }
}
