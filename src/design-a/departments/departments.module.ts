// ─────────────────────────────────────────
// 단어 사전
// ─────────────────────────────────────────
// controllers → "이 모듈에서 요청 받는 컨트롤러는 이거야" 등록하는 곳
// providers   → "이 모듈에서 실제 일 처리하는 서비스는 이거야" 등록하는 곳
// ─────────────────────────────────────────

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Department, DepartmentSchema } from './department.schema';

// 방금 만든 Controller 와 Service 가져오기
import { DepartmentsController } from './departments.controller';
import { DepartmentsService } from './departments.service';

@Module({
  imports: [
    // Department 스키마(데이터 양식) 를 이 모듈에서 쓸 수 있게 등록
    MongooseModule.forFeature([
      { name: Department.name, schema: DepartmentSchema },
    ]),
  ],
  // 요청 받는 컨트롤러 등록
  controllers: [DepartmentsController],
  // 실제 일 처리하는 서비스 등록
  providers: [DepartmentsService],
})
export class DepartmentsModule {}
