import { Body, Controller, Get, Post } from '@nestjs/common';
import { PrismaService } from './database/prisma.service';
import { randomUUID } from 'node:crypto'
import { CreateUserBody } from './dtos/create-user';
import { UserApiRepository } from './repositories/user-api-repository';

@Controller()
export class AppController {
  constructor(private userRepository: UserApiRepository) {}

  @Post()
  async getHello(@Body() body: CreateUserBody) {
    const {name , 'function': userFunction } = body

    await this.userRepository.create(name, userFunction);
  }
}
