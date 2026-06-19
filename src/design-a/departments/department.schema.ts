import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class Department extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ type: Types.ObjectId, ref: 'Department', default: null })
  parent_id: Types.ObjectId;
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);
