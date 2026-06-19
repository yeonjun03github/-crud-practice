// ─────────────────────────────────────────
// 단어 사전
// ─────────────────────────────────────────
// Types.ObjectId → MongoDB 의 고유 ID 타입
// ref            → 어느 컬렉션을 참조하는지 알려주는 것
// default: []    → 기본값이 빈 배열. 부서 처음 만들면 직원이 없으니까
// ─────────────────────────────────────────

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema()
export class Department extends Document {
  // 부서 이름 - 필수값
  @Prop({ required: true })
  name: string;

  // 상위 부서 ID - 없으면 최상위 부서(Root)
  @Prop({ type: Types.ObjectId, ref: 'Department', default: null })
  parent_id: Types.ObjectId;

  // 이 부서에 속한 직원들의 ID 목록 - 설계안 B 핵심
  // A 랑 다른 부분이 여기야
  @Prop({ type: [Types.ObjectId], ref: 'UserB', default: [] })
  user_ids: Types.ObjectId[];
}

export const DepartmentSchema = SchemaFactory.createForClass(Department);
