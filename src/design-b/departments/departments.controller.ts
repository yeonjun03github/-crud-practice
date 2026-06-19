// 필요한 도구들 가져오기
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';

// 실제 일 처리하는 서비스 가져오기
import { DepartmentsService } from './departments.service';

// /b/departments 로 오는 요청 담당
@Controller('b/departments')
export class DepartmentsController {
  // 서비스를 this.departmentsService 로 쓸 수 있게 받아옴
  constructor(private readonly departmentsService: DepartmentsService) {}

  // POST /b/departments → 부서 생성
  @Post()
  async create(@Body() body: { name: string; parent_id?: string }) {
    return this.departmentsService.create(body.name, body.parent_id);
  }

  // GET /b/departments → 부서 전체 조회 (각 부서의 직원 목록 포함)
  @Get()
  async findAll() {
    return this.departmentsService.findAll();
  }

  // GET /b/departments/:id → 부서 하나 조회
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.departmentsService.findOne(id);
  }

  // PUT /b/departments/:id → 부서 수정
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: { name: string }) {
    return this.departmentsService.update(id, body.name);
  }

  // DELETE /b/departments/:id → 부서 삭제
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.departmentsService.delete(id);
  }

  // POST /b/departments/:id/users → 부서에 직원 추가
  // Body 에서 userId 꺼내서 user_ids 배열에 넣음
  @Post(':id/users')
  async addUser(@Param('id') deptId: string, @Body() body: { userId: string }) {
    return this.departmentsService.addUser(deptId, body.userId);
  }

  // DELETE /b/departments/:id/users/:userId → 부서에서 직원 제거
  // user_ids 배열에서 해당 userId 를 빼냄
  @Delete(':id/users/:userId')
  async removeUser(
    @Param('id') deptId: string,
    @Param('userId') userId: string,
  ) {
    return this.departmentsService.removeUser(deptId, userId);
  }
}
