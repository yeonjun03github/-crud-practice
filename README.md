# crud-practice

NestJS + MongoDB 로 만든 CRUD API 연습 프로젝트.
사용자(User)와 부서(Department)의 관계를 두 가지 DB 설계 방식으로 구현하고 비교한다.

---

## 기술 스택

| 항목 | 내용 |
|------|------|
| 프레임워크 | NestJS |
| 데이터베이스 | MongoDB (Docker) |
| ODM | Mongoose |
| 언어 | TypeScript |

---

## 실행 방법

### 1. MongoDB 컨테이너 실행
```bash
docker run -d \
  --name crud-mongo \
  -p 27018:27017 \
  mongo
```

### 2. 패키지 설치
```bash
npm install
```

### 3. 서버 실행
```bash
npm run start:dev
```

서버 주소: `http://localhost:3000`

---

## 프로젝트 구조

```
src/
├── design-a/               # 설계안 A - User 가 부서를 참조
│   ├── users/
│   │   ├── user.schema.ts          # User 데이터 양식 (_id, usr_name, dept_id)
│   │   ├── users.service.ts        # User DB 작업 처리
│   │   ├── users.controller.ts     # /a/users 요청 담당
│   │   └── users.module.ts         # users 모듈 등록
│   └── departments/
│       ├── department.schema.ts    # Department 데이터 양식 (_id, name, parent_id)
│       ├── departments.service.ts  # Department DB 작업 처리
│       ├── departments.controller.ts # /a/departments 요청 담당
│       └── departments.module.ts   # departments 모듈 등록
│
├── design-b/               # 설계안 B - Department 가 User 목록을 참조
│   ├── users/
│   │   ├── user.schema.ts          # User 데이터 양식 (_id, name) - dept_id 없음
│   │   ├── users.service.ts        # User DB 작업 처리
│   │   ├── users.controller.ts     # /b/users 요청 담당
│   │   └── users.module.ts         # users 모듈 등록
│   └── departments/
│       ├── department.schema.ts    # Department 데이터 양식 (_id, name, parent_id, user_ids[])
│       ├── departments.service.ts  # Department DB 작업 처리
│       ├── departments.controller.ts # /b/departments 요청 담당
│       └── departments.module.ts   # departments 모듈 등록
│
└── app.module.ts           # 전체 모듈 등록 및 MongoDB 연결
```

---

## 두 가지 설계 방식 비교

### 설계안 A — User 가 부서를 참조

User 컬렉션이 `dept_id` 를 들고 있어서 부서를 직접 참조한다.

```
User {
  _id
  usr_name
  dept_id  →  Department._id
}

Department {
  _id
  name
  parent_id  →  Department._id (상위 부서)
}
```

**유저 조회 결과 예시 (populate 적용)**
```json
{
  "_id": "...",
  "usr_name": "홍길동",
  "dept_id": {
    "_id": "...",
    "name": "개발팀",
    "parent_id": null
  }
}
```

---

### 설계안 B — Department 가 User 목록을 참조

Department 컬렉션이 `user_ids` 배열을 들고 있어서 소속 직원 목록을 직접 관리한다.

```
User {
  _id
  name
}

Department {
  _id
  name
  parent_id   →  Department._id (상위 부서)
  user_ids[]  →  [ User._id, User._id, ... ]
}
```

**부서 조회 결과 예시 (populate 적용)**
```json
{
  "_id": "...",
  "name": "개발팀",
  "parent_id": null,
  "user_ids": [
    { "_id": "...", "name": "홍길동" },
    { "_id": "...", "name": "김철수" }
  ]
}
```

---

### 설계 비교표

| 항목 | 설계안 A | 설계안 B |
|------|----------|----------|
| 참조 방향 | User → Department | Department → User |
| 유저 조회 | 빠름 (dept_id 로 바로 참조) | 느림 (department 뒤져야 함) |
| 부서별 직원 조회 | 느림 (전체 User 검색) | 빠름 (user_ids 배열 바로 꺼냄) |
| 부서 이동 시 수정 위치 | 1곳 (User.dept_id) | 2곳 (기존 부서 배열 제거 + 새 부서 배열 추가) |
| 데이터 정합성 위험 | 낮음 | 높음 |
| 실무 사용 여부 | 기본값으로 주로 사용 | 멤버가 적고 고정적일 때 사용 |

---

## API 명세

### 설계안 A

#### Department

| Method | URL | 설명 |
|--------|-----|------|
| POST | /a/departments | 부서 생성 |
| GET | /a/departments | 부서 전체 조회 |
| GET | /a/departments/:id | 부서 하나 조회 |
| PUT | /a/departments/:id | 부서 수정 |
| DELETE | /a/departments/:id | 부서 삭제 |

#### User

| Method | URL | 설명 |
|--------|-----|------|
| POST | /a/users | 유저 생성 |
| GET | /a/users | 유저 전체 조회 (부서 정보 포함) |
| GET | /a/users/:id | 유저 하나 조회 (부서 정보 포함) |
| PUT | /a/users/:id | 유저 수정 |
| DELETE | /a/users/:id | 유저 삭제 |

---

### 설계안 B

#### Department

| Method | URL | 설명 |
|--------|-----|------|
| POST | /b/departments | 부서 생성 |
| GET | /b/departments | 부서 전체 조회 (직원 목록 포함) |
| GET | /b/departments/:id | 부서 하나 조회 |
| PUT | /b/departments/:id | 부서 수정 |
| DELETE | /b/departments/:id | 부서 삭제 |
| POST | /b/departments/:id/users | 부서에 직원 추가 |
| DELETE | /b/departments/:id/users/:userId | 부서에서 직원 제거 |

#### User

| Method | URL | 설명 |
|--------|-----|------|
| POST | /b/users | 유저 생성 |
| GET | /b/users | 유저 전체 조회 |
| GET | /b/users/:id | 유저 하나 조회 |
| DELETE | /b/users/:id | 유저 삭제 |

---

## 요청 예시

### 설계안 A - 유저 생성
```json
POST /a/users
{
  "usr_name": "홍길동",
  "dept_id": "부서_id"
}
```

### 설계안 B - 부서에 직원 추가
```json
POST /b/departments/:id/users
{
  "userId": "유저_id"
}
```

---

## 핵심 개념 정리

### NestJS 구조

```
요청 (Postman)
    ↓
Controller  →  요청을 받아서 Service 에 전달하는 홀 직원
    ↓
Service     →  실제 DB 작업을 처리하는 주방
    ↓
MongoDB     →  데이터 저장소
```

### Mongoose 주요 개념

| 개념 | 설명 |
|------|------|
| Schema | DB 에 저장할 데이터 양식 (엑셀의 열 이름 정의) |
| Model | 컬렉션(표)을 조작하는 도구 |
| populate | 참조된 ID 를 실제 데이터로 바꿔서 가져오는 것 |
| $push | 배열에 값 추가하는 MongoDB 명령어 |
| $pull | 배열에서 값 제거하는 MongoDB 명령어 |
| $addToSet | 배열에 중복 없이 값 추가하는 MongoDB 명령어 |