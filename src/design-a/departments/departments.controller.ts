// ─────────────────────────────────────────
// 단어 사전 (추가)
// ─────────────────────────────────────────
// 컨트롤러 → 손님 요청을 받아서 서비스에 전달하는 홀 직원
// @Get     → 데이터 조회 요청 (R)
// @Post    → 데이터 생성 요청 (C)
// @Put     → 데이터 수정 요청 (U)
// @Delete  → 데이터 삭제 요청 (D)
// @Param   → URL 에 있는 값을 꺼내는 도구. /departments/123 에서 123 을 꺼냄
// @Body    → 요청할 때 같이 보낸 데이터를 꺼내는 도구. 부서 이름 같은 것
// ─────────────────────────────────────────

// 컨트롤러, HTTP 메서드, Param, Body 도구들을 가져온다
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

// 방금 만든 서비스(실제 일 처리하는 곳)를 가져온다
import { DepartmentsService } from './departments.service';

// "이 클래스는 컨트롤러야, /departments 로 시작하는 요청을 받을게" 라고 선언
@Controller('a/departments')
export class DepartmentsController {
  // 서비스를 departmentsService 라는 변수로 받아온다
  // 이제 this.departmentsService.create() 이런 식으로 서비스 함수 호출 가능
  constructor(private readonly departmentsService: DepartmentsService) {}

  // POST /departments 요청 오면 이 함수 실행 - 부서 생성
  // @Body 로 요청에서 name 과 parent_id 를 꺼낸다
  @Post()
  async create(@Body() body: { name: string; parent_id?: string }) {
    return this.departmentsService.create(body.name, body.parent_id);
  }

  // GET /departments 요청 오면 이 함수 실행 - 부서 전체 조회
  @Get()
  async findAll() {
    return this.departmentsService.findAll();
  }

  // GET /departments/123 요청 오면 이 함수 실행 - 부서 하나 조회
  // :id 는 URL 에서 id 값을 받겠다는 표시
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.departmentsService.findOne(id);
  }

  // PUT /departments/123 요청 오면 이 함수 실행 - 부서 수정
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: { name: string }) {
    return this.departmentsService.update(id, body.name);
  }

  // DELETE /departments/123 요청 오면 이 함수 실행 - 부서 삭제
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.departmentsService.delete(id);
  }
}
