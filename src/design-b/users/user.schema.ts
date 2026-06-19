// ─────────────────────────────────────────
// 단어 사전
// ─────────────────────────────────────────
// @nestjs/mongoose → NestJS 에서 MongoDB 를 쓰게 해주는 패키지
// Prop             → 필드 하나를 정의하는 도구. @Prop() 이렇게 쓰면 DB 컬럼 하나 만드는 것
// Schema           → "이 클래스가 DB 양식이야" 라고 선언하는 도구
// SchemaFactory    → 클래스로 만든 양식을 Mongoose 가 실제로 쓸 수 있는 형태로 변환해주는 도구
// Document         → Mongoose 의 기본 기능들을 상속받는 것. 이걸 붙여야 save(), find() 같은 DB 기능 씀
// A 랑 비교하면 dept_id 필드가 통째로 사라진 게 핵심이야
// ─────────────────────────────────────────

// @nestjs/mongoose 패키지에서 Prop, Schema, SchemaFactory 를 가져온다
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

// mongoose 패키지에서 Document 를 가져온다
import { Document } from 'mongoose';

// "이 클래스는 DB 양식이야" 라고 선언
@Schema()
export class User extends Document {
  // 유저 이름 필드 - 필수값
  @Prop({ required: true })
  name: string;
}

// 클래스로 만든 양식을 Mongoose 가 실제로 쓸 수 있는 형태로 변환해서 내보내기
export const UserSchema = SchemaFactory.createForClass(User);
