// src/users/users.controller.ts
import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { NewUserDTO } from './dto/newuser.dto'

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get()
  async getUsers() {
    return this.usersService.findAll();
  }
  
  @Get(':email')
  async getDataByEmail(@Param('email') email: string) {
    return this.usersService.findByEmail(email);
  }
  
  @Post()
  async addNewUser(@Body() body: NewUserDTO) {
    const newUser = await this.usersService.addNewUser(body);
    return { success: true, user: newUser };
  }
  
}
