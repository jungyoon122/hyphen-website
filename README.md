# 하이픈 동아리 웹사이트

한양대학교 원자력공학과 1학년 3D 프린팅 동아리 **하이픈**의 웹사이트입니다.
Claude Code가 작업할 때 따르는 규칙과 기획은 [`CLAUDE.md`](./CLAUDE.md)에 있어요.

## 글·링크 고치는 곳

| 바꾸고 싶은 것 | 파일 |
| --- | --- |
| 대문 문구, 숫자, 구글폼 주소, 인스타그램, 이메일, 활동 장소 | `src/lib/site.ts` |
| 사이트 색상 | `src/app/globals.css` 맨 위 `@theme` 부분 |
| 메인 페이지 | `src/app/page.tsx` |
| 소개 / 신입생(FAQ) | `src/app/about/page.tsx`, `src/app/join/page.tsx` |
| 가이드 목록 / Fusion 360 가이드 | `src/lib/guides.ts`, `src/app/guide/fusion-360/page.tsx` |
| 프로젝트 / 공지 (지금은 "준비 중") | `src/app/projects/page.tsx`, `src/app/notice/page.tsx` |

`(임시)`나 `TODO`라고 적힌 곳이 아직 실제 내용으로 바꿔야 하는 부분이에요.

## 내 컴퓨터에서 미리 보기

1. [Node.js](https://nodejs.org) (LTS 버전)를 설치합니다.
2. 이 폴더에서 터미널을 열고 아래를 차례로 입력합니다.
   ```bash
   npm install     # 처음 한 번만: 필요한 부품 내려받기
   npm run dev     # 미리보기 서버 켜기
   ```
3. 브라우저에서 http://localhost:3000 을 엽니다. 파일을 고치고 저장하면 화면이 바로 바뀌어요.

## 인터넷에 올리기 (Vercel)

1. https://vercel.com 에서 **Continue with GitHub**로 가입합니다.
2. **Add New… → Project**에서 `hyphen-website` 저장소를 **Import**합니다.
3. 설정은 그대로 두고 **Deploy**를 누릅니다. 1~2분 뒤 `https://…vercel.app` 주소가 생겨요.
4. 이후에는 GitHub에 코드가 올라갈 때마다 자동으로 다시 배포됩니다.
