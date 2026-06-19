// ─────────────────────────────────────────
// 단어 사전
// ─────────────────────────────────────────
// populate → dept_id 로 부서 찾아서 부서 정보 통째로 붙여오는 것
//            예) dept_id: "123" → dept_id: { _id: "123", name: "개발팀" }
// ─────────────────────────────────────────

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User } from './user.schema';

// "이 클래스는 서비스야" 라고 NestJS 에게 알려주는 표시
@Injectable()
export class UsersService {
  // DB 의 users 표를 userModel 이라는 변수로 받아온다
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
  ) {}

  // 유저 새로 만들기
  // usr_name(이름) 과 dept_id(소속 부서 ID) 를 받아서 저장
  async create(usr_name: string, dept_id: string) {
    const user = new this.userModel({
      usr_name,
      dept_id: new Types.ObjectId(dept_id),
    });
    return user.save();
  }

  // 유저 전체 조회
  // populate 로 dept_id 에 해당하는 부서 정보도 같이 가져옴
  async findAll() {
    return this.userModel.find().populate('dept_id').exec();
  }

  // 유저 하나 조회 - id 로 찾고 부서 정보도 같이 가져옴
  async findOne(id: string) {
    return this.userModel.findById(id).populate('dept_id').exec();
  }

  // 유저 수정 - id 로 찾아서 이름이나 부서 바꿔
  async update(id: string, usr_name?: string, dept_id?: string) {
    return this.userModel
      .findByIdAndUpdate(
        id,
        {
          // 값이 들어온 것만 업데이트
          ...(usr_name && { usr_name }),
          ...(dept_id && { dept_id: new Types.ObjectId(dept_id) }),
        },
        // 수정된 후 데이터를 돌려줘
        { new: true },
      )
      .populate('dept_id')
      .exec();
  }

  // 유저 삭제 - id 로 찾아서 지워
  async delete(id: string) {
    return this.userModel.findByIdAndDelete(id).exec();
  }
}
