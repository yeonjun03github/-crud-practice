// as → "이 이름으로 불러줘" 라는 별명 붙이기
// design-a 거랑 design-b 거 이름이 같아서 충돌나니까 별명으로 구분하는 거야

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';

// design-a 모듈들 - 뒤에 A 붙여서 구분
import { UsersModule as UsersModuleA } from './design-a/users/users.module';
import { DepartmentsModule as DepartmentsModuleA } from './design-a/departments/departments.module';

// design-b 모듈들 - 뒤에 B 붙여서 구분
import { UsersModule as UsersModuleB } from './design-b/users/users.module';
import { DepartmentsModule as DepartmentsModuleB } from './design-b/departments/departments.module';

@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27018/crud-practice'),
    // design-a 모듈 등록
    UsersModuleA,
    DepartmentsModuleA,
    // design-b 모듈 등록
    UsersModuleB,
    DepartmentsModuleB,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
