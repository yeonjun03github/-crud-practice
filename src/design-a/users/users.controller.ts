// ─────────────────────────────────────────
// 단어 사전
// ─────────────────────────────────────────
// @Controller('users') → /users 로 오는 요청 내가 받을게
// @Post                → 생성 요청 (C)
// @Get                 → 조회 요청 (R)
// @Put                 → 수정 요청 (U)
// @Delete              → 삭제 요청 (D)
// @Param('id')         → URL 에서 id 값 꺼내기. /users/123 에서 123 꺼냄
// @Body()              → 요청이랑 같이 보낸 데이터 꺼내기. { usr_name: "홍길동" } 같은 것
// ─────────────────────────────────────────

import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { UsersService } from './users.service';

// /users 로 오는 요청 담당
@Controller('a/users')
export class UsersController {
  // 서비스를 this.usersService 로 쓸 수 있게 받아옴
  constructor(private readonly usersService: UsersService) {}

  // POST /users → 유저 생성
  // Body 에서 usr_name(이름) 과 dept_id(소속 부서 ID) 꺼내서 서비스에 넘김
  @Post()
  async create(@Body() body: { usr_name: string; dept_id: string }) {
    return this.usersService.create(body.usr_name, body.dept_id);
  }

  // GET /users → 유저 전체 조회 (부서 정보 포함)
  @Get()
  async findAll() {
    return this.usersService.findAll();
  }

  // GET /users/:id → id 에 해당하는 유저 하나 조회 (부서 정보 포함)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  // PUT /users/:id → id 에 해당하는 유저 수정
  // 이름이나 부서 둘 다 바꿀 수 있고, 하나만 바꿔도 됨
  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: { usr_name?: string; dept_id?: string },
  ) {
    return this.usersService.update(id, body.usr_name, body.dept_id);
  }

  // DELETE /users/:id → id 에 해당하는 유저 삭제
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.usersService.delete(id);
  }
}
