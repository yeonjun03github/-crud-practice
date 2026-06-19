import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Department } from './department.schema';

@Injectable()
export class DepartmentsService {
  constructor(
    @InjectModel(Department.name)
    private departmentModel: Model<Department>,
  ) {}

  async create(name: string, parent_id?: string) {
    const department = new this.departmentModel({
      name,
      parent_id: parent_id ? new Types.ObjectId(parent_id) : null,
    });
    return department.save();
  }

  async findAll() {
    return this.departmentModel.find().exec();
  }

  async findOne(id: string) {
    return this.departmentModel.findById(id).exec();
  }

  async update(id: string, name: string) {
    return this.departmentModel
      .findByIdAndUpdate(id, { name }, { new: true })
      .exec();
  }

  async delete(id: string) {
    return this.departmentModel.findByIdAndDelete(id).exec();
  }
}
