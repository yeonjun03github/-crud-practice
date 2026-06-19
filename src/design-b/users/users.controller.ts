// 필요한 도구들 가져오기
import { Controller, Get, Post, Delete, Param, Body } from '@nestjs/common';

// 실제 일 처리하는 서비스 가져오기
import { UsersService } from './users.service';

// /b/users 로 오는 요청 담당
@Controller('b/users')
export class UsersController {
  // 서비스를 this.usersService 로 쓸 수 있게 받아옴
  constructor(private readonly usersService: UsersService) {}

  // POST /b/users → 유저 생성
  // Body 에서 name 꺼내서 서비스에 넘김
  @Post()
  async create(@Body() body: { name: string }) {
    return this.usersService.create(body.name);
  }

  // GET /b/users → 유저 전체 조회
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  // GET /b/users/:id → 유저 하나 조회
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  // DELETE /b/users/:id → 유저 삭제
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.usersService.delete(id);
  }
}
