import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class User extends Document {
  @Prop({ required: true })
  usr_name: string;

  @Prop({ type: Types.ObjectId, ref: 'Department', required: true })
  dept_id: Types.ObjectId;
}

export const UserSchema = SchemaFactory.createForClass(User);
