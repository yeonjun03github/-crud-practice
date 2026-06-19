// @nestjs/mongoose 에서 Injectable, InjectModel 가져오기
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';

// Model → DB 조작 도구, Types → ObjectId 변환 도구
import { Model, Types } from 'mongoose';

// 방금 만든 Department 스키마 가져오기
import { Department } from './department.schema';

// "이 클래스는 서비스야" 라고 NestJS 에게 알려주는 표시
@Injectable()
export class DepartmentsService {
  // DB 의 departments 표를 departmentModel 변수로 받아옴
  constructor(
    @InjectModel('DepartmentB')
    private departmentModel: Model<Department>,
  ) {}

  // 부서 새로 만들기
  async create(name: string, parent_id?: string) {
    const department = new this.departmentModel({
      name,
      // parent_id 있으면 변환, 없으면 null (최상위 부서)
      parent_id: parent_id ? new Types.ObjectId(parent_id) : null,
    });
    return department.save();
  }

  // 부서 전체 조회
  // populate('user_ids') → user_ids 배열 안의 ID 들을 실제 유저 정보로 바꿔서 가져옴
  async findAll() {
    return this.departmentModel.find().populate('user_ids').exec();
  }

  // 부서 하나 조회
  async findOne(id: string) {
    return this.departmentModel.findById(id).populate('user_ids').exec();
  }

  // 부서 이름 수정
  async update(id: string, name: string) {
    return this.departmentModel
      .findByIdAndUpdate(id, { name }, { new: true })
      .exec();
  }

  // 부서 삭제
  async delete(id: string) {
    return this.departmentModel.findByIdAndDelete(id).exec();
  }

  // 부서에 직원 추가 - user_ids 배열에 유저 ID 넣기
  // $push → 배열에 값을 추가하는 MongoDB 명령어
  async addUser(deptId: string, userId: string) {
    return this.departmentModel
      .findByIdAndUpdate(
        deptId,
        { $addToSet: { user_ids: new Types.ObjectId(userId) } },
        { new: true },
      )
      .populate('user_ids')
      .exec();
  }

  // 부서에서 직원 제거 - user_ids 배열에서 유저 ID 빼기
  // $pull → 배열에서 값을 제거하는 MongoDB 명령어
  async removeUser(deptId: string, userId: string) {
    return this.departmentModel
      .findByIdAndUpdate(
        deptId,
        { $pull: { user_ids: new Types.ObjectId(userId) } },
        { new: true },
      )
      .populate('user_ids')
      .exec();
  }
}
