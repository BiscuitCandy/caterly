import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { SignInDTO } from './dto/signin.dto';

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService,
              private users: UsersService ) {}
    
    async checkCred (data: SignInDTO) {
      const credentials = await this.users.findByEmail(data.email.toLowerCase());
      // console.log(credentials);
      
      // if credentials is null return status ok = false
      if (!credentials) 
      return {'ok': false, 'message': "Invalid Credentials"};
      
      // if credentials.hashWord != data.hashWord return satus ok true but signIn = False
      else if (credentials.hashWord != data.hashWord)
      return {'ok': true, 'signIn': false, 'message': "Incorrect Password"};
      
      // else signIn true and status ok = true   
      else 
      return {'ok': true, 'signIn': true, 'message': "SignIn Successful"};
    }
}
