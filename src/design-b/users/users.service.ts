// 필요한 도구들 가져오기
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

// 방금 만든 User 스키마 가져오기
import { User } from './user.schema';

// "이 클래스는 서비스야" 라고 NestJS 에게 알려주는 표시
@Injectable()
export class UsersService {
  // DB 의 users 표를 userModel 변수로 받아옴
  // 'UserB' 로 바꿔야 모듈에서 등록한 이름이랑 일치해
  constructor(
    @InjectModel('UserB')
    private userModel: Model<User>,
  ) {}
  // 유저 새로 만들기 - 이름만 받으면 돼. 부서 정보 없음
  async create(name: string) {
    const user = new this.userModel({ name });
    return user.save();
  }

  // 유저 전체 조회
  async findAll() {
    return this.userModel.find().exec();
  }

  // 유저 하나 조회
  async findOne(id: string) {
    return this.userModel.findById(id).exec();
  }

  // 유저 삭제
  async delete(id: string) {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
