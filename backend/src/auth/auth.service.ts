import {
  Injectable,
  UnauthorizedException
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

  constructor(
    private jwtService: JwtService
  ) {}

  async login(
    email: string,
    password: string
  ) {

    // temporary user
    if (
      email !== 'admin@trustbank.com' ||
      password !== 'Admin123!'
    ) {
      throw new UnauthorizedException(
        'Invalid credentials'
      );
    }

    const user = {
      id: 1,
      name: 'Michael',
      email,
      role: 'admin'
    };

    const access_token =
      await this.jwtService.signAsync(user);

    return {
      access_token,
      user
    };
  }
}