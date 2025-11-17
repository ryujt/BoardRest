# BoardRest API Server

학습용 REST API 서버입니다. Express.js를 사용하여 구현되었으며, 게시판 시스템의 전체적인 기능을 제공합니다.

## 주요 기능

- **4가지 리소스**: 게시글(Posts), 사용자(Users), 댓글(Comments), 카테고리(Categories)
- **완전한 CRUD**: Create, Read, Update, Delete 모두 지원
- **페이지네이션**: 대량의 데이터를 페이지 단위로 조회
- **정렬**: 원하는 필드로 오름차순/내림차순 정렬
- **검색 및 필터링**: 키워드 검색과 다양한 필터 옵션
- **유효성 검증**: 요청 데이터 검증 및 에러 처리
- **통계 API**: 전체 데이터 통계 제공
- **CORS 지원**: 모든 도메인에서 API 호출 가능

## 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 샘플 데이터 생성
```bash
npm run init-data
```

### 3. 서버 실행
```bash
npm start
```

서버가 `http://localhost:3000` 에서 실행됩니다.

## API 엔드포인트

### 루트 엔드포인트
- `GET /` - API 정보 및 사용 가능한 엔드포인트 목록

### 게시글 (Posts)
- `GET /posts` - 모든 게시글 조회 (페이지네이션, 검색, 정렬 지원)
- `GET /posts/:id` - 특정 게시글 조회
- `POST /posts` - 새 게시글 생성
- `PUT /posts/:id` - 게시글 전체 수정
- `PATCH /posts/:id` - 게시글 부분 수정
- `DELETE /posts/:id` - 게시글 삭제
- `POST /posts/:id/view` - 조회수 증가
- `POST /posts/:id/like` - 좋아요 증가

### 사용자 (Users)
- `GET /users` - 모든 사용자 조회 (페이지네이션 지원)
- `GET /users/:id` - 특정 사용자 조회
- `POST /users` - 새 사용자 생성
- `PUT /users/:id` - 사용자 정보 수정
- `DELETE /users/:id` - 사용자 삭제

### 댓글 (Comments)
- `GET /comments` - 모든 댓글 조회 (게시글별 필터 지원)
- `GET /comments/:id` - 특정 댓글 조회
- `POST /comments` - 새 댓글 생성
- `PUT /comments/:id` - 댓글 수정
- `DELETE /comments/:id` - 댓글 삭제

### 카테고리 (Categories)
- `GET /categories` - 모든 카테고리 조회
- `GET /categories/:id` - 특정 카테고리 조회
- `POST /categories` - 새 카테고리 생성
- `PUT /categories/:id` - 카테고리 수정
- `DELETE /categories/:id` - 카테고리 삭제

### 통계 (Stats)
- `GET /stats` - 전체 통계 조회

## 사용 예제

### 페이지네이션
```bash
# 1페이지, 10개씩 조회 (기본값)
curl "http://localhost:3000/posts?_page=1&_limit=10"

# 2페이지, 5개씩 조회
curl "http://localhost:3000/posts?_page=2&_limit=5"
```

**응답 형식:**
```json
{
  "data": [...],
  "total": 15,
  "page": 1,
  "limit": 10,
  "totalPages": 2
}
```

### 정렬
```bash
# 생성일 기준 내림차순 (최신순)
curl "http://localhost:3000/posts?_sort=createdAt&_order=desc"

# 조회수 기준 내림차순
curl "http://localhost:3000/posts?_sort=views&_order=desc"

# 제목 기준 오름차순
curl "http://localhost:3000/posts?_sort=title&_order=asc"
```

### 검색
```bash
# 제목이나 내용에 "React"가 포함된 게시글 검색
curl "http://localhost:3000/posts?q=React"
```

### 필터링
```bash
# 특정 카테고리의 게시글만 조회
curl "http://localhost:3000/posts?categoryId=1"

# 특정 사용자의 게시글만 조회
curl "http://localhost:3000/posts?userId=2"

# 특정 게시글의 댓글만 조회
curl "http://localhost:3000/comments?postId=1001"
```

### 조합 사용
```bash
# 카테고리가 4이고, "JavaScript"를 검색하며, 조회수 순으로 정렬
curl "http://localhost:3000/posts?categoryId=4&q=JavaScript&_sort=views&_order=desc&_page=1&_limit=5"
```

### 게시글 생성
```bash
curl -X POST http://localhost:3000/posts \
  -H "Content-Type: application/json" \
  -d '{
    "title": "새로운 게시글",
    "content": "게시글 내용입니다",
    "userId": "1",
    "categoryId": "2"
  }'
```

### 게시글 수정
```bash
# PUT - 전체 수정 (모든 필드 필요)
curl -X PUT http://localhost:3000/posts/1001 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "수정된 제목",
    "content": "수정된 내용"
  }'

# PATCH - 부분 수정 (일부 필드만 가능)
curl -X PATCH http://localhost:3000/posts/1001 \
  -H "Content-Type: application/json" \
  -d '{"likes": 100}'
```

### 사용자 생성
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "newuser",
    "email": "newuser@example.com",
    "name": "새로운 사용자",
    "bio": "안녕하세요!"
  }'
```

### 댓글 생성
```bash
curl -X POST http://localhost:3000/comments \
  -H "Content-Type: application/json" \
  -d '{
    "postId": "1001",
    "userId": "2",
    "content": "좋은 글 감사합니다!"
  }'
```

### 조회수 증가
```bash
curl -X POST http://localhost:3000/posts/1001/view
```

### 좋아요
```bash
curl -X POST http://localhost:3000/posts/1001/like
```

### 통계 조회
```bash
curl http://localhost:3000/stats
```

**응답 예시:**
```json
{
  "totalPosts": 15,
  "totalUsers": 5,
  "totalComments": 20,
  "totalCategories": 5,
  "totalViews": 23456,
  "totalLikes": 1234
}
```

## 데이터 구조

### Post (게시글)
```json
{
  "id": "1001",
  "title": "게시글 제목",
  "content": "게시글 내용",
  "userId": "1",
  "categoryId": "1",
  "views": 0,
  "likes": 0,
  "createdAt": "2024-03-01T00:00:00.000Z",
  "updatedAt": "2024-03-01T00:00:00.000Z"
}
```

### User (사용자)
```json
{
  "id": "1",
  "username": "admin",
  "email": "admin@example.com",
  "name": "관리자",
  "bio": "시스템 관리자입니다",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### Comment (댓글)
```json
{
  "id": "2001",
  "postId": "1001",
  "userId": "2",
  "content": "댓글 내용",
  "createdAt": "2024-03-01T00:00:00.000Z"
}
```

### Category (카테고리)
```json
{
  "id": "1",
  "name": "공지사항",
  "description": "중요한 공지사항을 확인하세요",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## 에러 응답

API는 다음과 같은 형식으로 에러를 반환합니다:

```json
{
  "error": "에러 메시지"
}
```

### HTTP 상태 코드
- `200 OK` - 요청 성공
- `201 Created` - 리소스 생성 성공
- `400 Bad Request` - 잘못된 요청 (유효성 검증 실패)
- `404 Not Found` - 리소스를 찾을 수 없음
- `409 Conflict` - 중복된 데이터 (이메일, 사용자명 등)
- `500 Internal Server Error` - 서버 오류

## 데이터 저장

모든 데이터는 `data/` 디렉토리에 JSONL(JSON Lines) 형식으로 저장됩니다:

- `data/posts.jsonl` - 게시글
- `data/users.jsonl` - 사용자
- `data/comments.jsonl` - 댓글
- `data/categories.jsonl` - 카테고리

서버를 재시작해도 데이터가 유지됩니다.

## 샘플 데이터

초기 샘플 데이터에는 다음이 포함되어 있습니다:

- **5개의 카테고리**: 공지사항, 자유게시판, 질문과답변, 기술, 프로젝트
- **5명의 사용자**: 다양한 역할의 사용자
- **15개의 게시글**: 다양한 주제의 샘플 게시글
- **20개의 댓글**: 게시글에 대한 댓글

## 학습 포인트

이 프로젝트를 통해 다음을 학습할 수 있습니다:

1. **REST API 설계**: RESTful 원칙에 따른 API 설계
2. **CRUD 작업**: Create, Read, Update, Delete 구현
3. **Express.js**: Node.js 웹 프레임워크 사용법
4. **미들웨어**: 유효성 검증, CORS, 에러 처리
5. **파일 시스템**: Node.js fs 모듈을 사용한 데이터 저장
6. **쿼리 파라미터**: 페이지네이션, 정렬, 검색, 필터링
7. **HTTP 메서드**: GET, POST, PUT, PATCH, DELETE
8. **상태 코드**: 적절한 HTTP 상태 코드 사용

## 개발 팁

### 데이터 초기화
데이터를 처음 상태로 되돌리려면:
```bash
npm run init-data
```

### API 테스트
- [Postman](https://www.postman.com/)
- [Insomnia](https://insomnia.rest/)
- [REST Client (VS Code Extension)](https://marketplace.visualstudio.com/items?itemName=humao.rest-client)
- curl 명령어

### 프론트엔드 연동
이 API는 CORS가 활성화되어 있어 모든 프론트엔드 프레임워크에서 사용 가능합니다:
- React
- Vue.js
- Angular
- Vanilla JavaScript

## 라이선스

ISC

## 기여

이 프로젝트는 학습용으로 만들어졌습니다. 자유롭게 수정하고 개선하세요!