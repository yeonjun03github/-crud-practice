// NestJS 모듈 도구 가져오기
import { Module } from '@nestjs/common';

// MongoDB 연결 도구 가져오기
import { MongooseModule } from '@nestjs/mongoose';

// 방금 만든 Department 스키마(데이터 양식) 가져오기
import { Department, DepartmentSchema } from './department.schema';

// 요청 받는 파일 가져오기
import { DepartmentsController } from './departments.controller';

// 실제 일 하는 파일 가져오기
import { DepartmentsService } from './departments.service';

@Module({
  imports: [
    // DB 에서 departments 표 쓸 거야
    MongooseModule.forFeature([
      // 'DepartmentB' 로 등록
      { name: 'DepartmentB', schema: DepartmentSchema },
    ]),
  ],
  // 요청 받는 파일은 이거야
  controllers: [DepartmentsController],
  // 실제 일 하는 파일은 이거야
  providers: [DepartmentsService],
})
export class DepartmentsModule {}
