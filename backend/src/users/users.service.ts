import { Injectable } from '@nestjs/common';

import {
  InjectRepository,
} from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { User } from '../users/user.entity';

@Injectable()
export class UsersService {

  constructor(

    @InjectRepository(User)
    private readonly repository:
      Repository<User>,

  ) {}

  create(user: Partial<User>) {

    return this.repository.save(user);
  }

  findByEmail(email: string) {

    return this.repository.findOne({
      where: { email },
    });
  }

  findAll() {

    return this.repository.find();
  }
}