import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './user.schema';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';

@Module({
  imports: [
    // DB 에서 users 표 쓸 거야
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
  ],
  // 요청 받는 파일은 이거야
  controllers: [UsersController],
  // 실제 일 하는 파일은 이거야
  providers: [UsersService],
})
export class UsersModule {}
