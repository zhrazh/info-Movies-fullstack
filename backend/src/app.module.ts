import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ReviewsModule } from './reviews/reviews.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AiModule } from './ai/ai.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { TasksModule } from './tasks/tasks.module';
import { TmdbModule } from './tmdb/tmdb.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule,
    UsersModule,
    AuthModule,
    TasksModule,
    AiModule,
    ReviewsModule,
    TmdbModule,
  ThrottlerModule.forRoot([
    {
      ttl: 60000,
      limit: 10,
    },
  ]),],
  controllers: [AppController],
  providers: [AppService],

})
export class AppModule { }