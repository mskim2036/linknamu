# 링크나무

내 모든 링크를 한 페이지에 모아 두고 하나의 URL로 공유하는 서비스입니다.

## 실행

```bash
npm install
cp .env.example .env.local   # MONGODB_URI 입력
npm run dev
```

http://localhost:3000 에서 확인합니다. `MONGODB_URI`가 없어도 페이지와 링크 이동은 동작하며, 클릭 수만 저장되지 않습니다.

## 내용 수정

- 이름, 소개, 사진, 링크: `src/data/site.ts`
- 프로필 사진 파일: `public/`

## 클릭 수 집계

카드는 `/go/[id]`를 거쳐 실제 주소로 이동하며, 이때 MongoDB `clicks` 컬렉션의 `{ _id: 링크 id, count }`가 1 증가합니다.

## 배포

Vercel에 프로젝트를 연결하고 환경 변수 `MONGODB_URI`를 등록합니다.
