import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PrismaService } from './database/prisma.service';
import { UserApiRepository } from './repositories/user-api-repository';
import { PrismaUserApiRepository } from './repositories/prisma/prisma-user-api-repository';

@Module({
  imports: [],
  controllers: [AppController],
  providers: [
    PrismaService,
    {
      provide: UserApiRepository,
      useClass: PrismaUserApiRepository,
    }

  ],
})
export class AppModule {}
