# 도착까지 BYARRIVAL

> 출근 시간과 컨디션에 맞춰 읽을 만큼만, 도착과 함께 끝나는 뉴스 **도착까지**의 앱 레포지토리입니다. <br />
> KUSITMS 34th · TEAM K-PASS

<img width="100%" alt="도착까지 배너" src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/banner.png" />

<br />

## 🚇 서비스 소개

출퇴근 지하철에서 뉴스를 열면 끝까지 읽기 전에 내려야 하고, 무엇부터 읽을지 고르다 시간이 갑니다.
**도착까지**는 이동 시간과 오늘의 컨디션에 맞춰 뉴스 묶음, 즉 **노선**을 만들어 줍니다.
정거장을 지나듯 기사를 하나씩 넘기고, AI 3줄 요약으로 핵심만 읽고, 퀴즈로 한 번 더 기억합니다.
도착하면 오늘 읽은 기록이 쌓입니다.

<p align="center">
  <a href="https://apps.apple.com/kr/app/%EB%8F%84%EC%B0%A9%EA%B9%8C%EC%A7%80/id6831628657">
    <img src="https://img.shields.io/badge/App_Store에서_다운로드-0D96F6?style=for-the-badge&logo=appstore&logoColor=white" alt="App Store에서 다운로드" height="40" />
  </a>
</p>

<br />

## ✨ 주요 기능

<table>
  <tr>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-01-onboarding.png" alt="출근길 설정" /></td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-02-condition.png" alt="오늘의 컨디션" /></td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-03-feed.png" alt="정거장 뉴스" /></td>
    <td align="center" width="25%"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-04-summary.png" alt="핵심 요약" /></td>
  </tr>
  <tr>
    <td align="center"><b>출근길 설정</b><br />출근 시간과 이동 요일만 알려주세요</td>
    <td align="center"><b>오늘의 컨디션</b><br />컨디션에 맞춰<br />분량과 난이도가 달라져요</td>
    <td align="center"><b>정거장 뉴스</b><br />정거장 지나듯 가볍게 넘겨 읽어요</td>
    <td align="center"><b>핵심 요약</b><br />AI 3줄 요약, 궁금하면 원문으로</td>
  </tr>
  <tr>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-05-quiz.png" alt="도착 퀴즈" /></td>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-06-arrival.png" alt="완주 기록" /></td>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-07-smalltalk.png" alt="에디터 픽" /></td>
    <td align="center"><img src="https://raw.githubusercontent.com/KUSITMS-BYARRIVAL/BYARRIVAL_BE/dev/docs/images/screen-08-push.png" alt="출근 알림" /></td>
  </tr>
  <tr>
    <td align="center"><b>도착 퀴즈</b><br />읽은 내용을 퀴즈로 한 번 더</td>
    <td align="center"><b>완주 기록</b><br />도착하면 스트릭과 기록이 쌓여요</td>
    <td align="center"><b>에디터 픽</b><br />오늘 바로 쓰는<br />스몰토크와 상식 용어</td>
    <td align="center"><b>출근 알림</b><br />출근 시간에 맞춰 알려드려요</td>
  </tr>
</table>

<br />

## 🖥 기술 스택

| Category                    | Stack                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Language**                | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)                                                                                                                                                                                                                                                                                                                                                |
| **Framework**               | ![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![React Native](https://img.shields.io/badge/React_Native_0.88-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) ![Expo](https://img.shields.io/badge/Expo_SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)                                                                                                                             |
| **Routing**                 | ![Expo Router](<https://img.shields.io/badge/Expo_Router_(Typed_Routes)-000020?style=for-the-badge&logo=expo&logoColor=white>)                                                                                                                                                                                                                                                                                                                                   |
| **Styling**                 | ![NativeWind](https://img.shields.io/badge/NativeWind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) ![clsx](https://img.shields.io/badge/clsx-F7DF1E?style=for-the-badge&logoColor=black) ![tailwind-merge](https://img.shields.io/badge/tailwind--merge-06B6D4?style=for-the-badge&logoColor=white) ![CVA](https://img.shields.io/badge/CVA-20232A?style=for-the-badge&logoColor=white)                                                       |
| **UI / Animation**          | ![Reanimated](https://img.shields.io/badge/Reanimated-6C47FF?style=for-the-badge&logoColor=white) ![Gesture Handler](https://img.shields.io/badge/Gesture_Handler-6C47FF?style=for-the-badge&logoColor=white) ![Lottie](https://img.shields.io/badge/lottie--react--native-00DDB3?style=for-the-badge&logo=lottiefiles&logoColor=white) ![react-native-svg](https://img.shields.io/badge/react--native--svg-FFB13B?style=for-the-badge&logo=svg&logoColor=black) |
| **State Management**        | ![Zustand](https://img.shields.io/badge/Zustand-443E38?style=for-the-badge&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                      |
| **Data Fetching / Caching** | ![TanStack Query](https://img.shields.io/badge/TanStack_Query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white) ![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)                                                                                                                                                                                                                                     |
| **Compiler Optimization**   | ![React Compiler](https://img.shields.io/badge/React_Compiler-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)                                                                                                                                                                                                                                                                                                                                            |
| **Auth / Push**             | ![Apple](https://img.shields.io/badge/Apple_Login-000000?style=for-the-badge&logo=apple&logoColor=white) ![Kakao](https://img.shields.io/badge/Kakao_Login-FFCD00?style=for-the-badge&logo=kakaotalk&logoColor=black) ![FCM](https://img.shields.io/badge/Firebase_Cloud_Messaging-DD2C00?style=for-the-badge&logo=firebase&logoColor=white)                                                                                                                     |
| **Analytics**               | ![PostHog](https://img.shields.io/badge/PostHog-000000?style=for-the-badge&logo=posthog&logoColor=white)                                                                                                                                                                                                                                                                                                                                                         |
| **Code Quality / Linting**  | ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white) ![eslint-config-expo](https://img.shields.io/badge/eslint--config--expo-000020?style=for-the-badge&logo=expo&logoColor=white) ![eslint-plugin-query](https://img.shields.io/badge/eslint--plugin--query-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)                                                                                        |
| **Code Formatting**         | ![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black) ![prettier-plugin-tailwindcss](https://img.shields.io/badge/prettier--plugin--tailwindcss-06B6D4?style=for-the-badge&logoColor=white)                                                                                                                                                                                                                |
| **Git Hooks / Automation**  | ![Husky](https://img.shields.io/badge/Husky-000000?style=for-the-badge&logoColor=white) ![lint-staged](https://img.shields.io/badge/lint--staged-F05032?style=for-the-badge&logoColor=white) ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)                                                                                                                                        |
| **Unit Testing**            | ![Jest](<https://img.shields.io/badge/Jest_(jest--expo)-C21325?style=for-the-badge&logo=jest&logoColor=white>) ![Testing Library](https://img.shields.io/badge/React_Native_Testing_Library-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white)                                                                                                                                                                                                      |
| **Build / Deploy**          | ![EAS Build](https://img.shields.io/badge/EAS_Build-000020?style=for-the-badge&logo=expo&logoColor=white) ![EAS Update](<https://img.shields.io/badge/EAS_Update_(OTA)-000020?style=for-the-badge&logo=expo&logoColor=white>)                                                                                                                                                                                                                                    |
| **Code Review**             | ![CodeRabbit](https://img.shields.io/badge/CodeRabbit-FF570A?style=for-the-badge&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                |
| **Package Manager**         | ![npm](https://img.shields.io/badge/npm-CB3837?style=for-the-badge&logo=npm&logoColor=white)                                                                                                                                                                                                                                                                                                                                                                     |
| **Collaboration**           | ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white) ![Jira](https://img.shields.io/badge/Jira-0052CC?style=for-the-badge&logo=jira&logoColor=white) ![Notion](https://img.shields.io/badge/Notion-000000?style=for-the-badge&logo=notion&logoColor=white) ![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white)                                                   |

<br />

## 📁 폴더 구조

```
src/
├── app/                        # 라우트
│   ├── _layout.tsx             # 루트 레이아웃 · 인증 가드
│   ├── +native-intent.ts       # 딥링크 경로 처리 (카카오 로그인 복귀 URL 제외)
│   ├── (auth)/                 # 로그인
│   │   └── sign-in.tsx
│   ├── (onboarding)/           # 온보딩
│   │   ├── terms.tsx           # 약관
│   │   ├── nickname.tsx        # 닉네임
│   │   ├── user-type.tsx       # 유저 유형
│   │   ├── job-group.tsx       # 직군
│   │   ├── interests.tsx       # 관심사
│   │   ├── region.tsx          # 지역
│   │   ├── departure-time.tsx  # 출발 시간
│   │   ├── travel-time.tsx     # 이동 시간
│   │   └── complete.tsx        # 완료
│   └── (app)/                  # 메인
│       ├── (tabs)/             # 하단 탭
│       │   ├── index.tsx       # 홈
│       │   ├── archive.tsx     # 보관함
│       │   └── my.tsx          # 마이
│       ├── ride/               # 탑승
│       │   ├── condition.tsx   # 컨디션
│       │   ├── boarding-pass.tsx # 탑승권
│       │   ├── select.tsx      # 카드 선택
│       │   ├── stop.tsx        # 정류장
│       │   └── arrival.tsx     # 도착
│       ├── quiz/               # 퀴즈 · 결과 (2)
│       ├── smalltalk/          # 스몰톡 (1)
│       ├── profile/            # 프로필 · 정보 수정 (8)
│       ├── notifications.tsx   # 알림
│       └── trending.tsx        # 인기
├── screens/                    # 도메인별 화면 구현
├── components/                 # 공통 UI 컴포넌트
├── apis/                       # API 서비스
├── hooks/
│   ├── queries/                # 조회 훅
│   ├── mutations/              # 변경 훅
│   └── use-*.ts                # 공통 훅
├── stores/                     # 전역 상태 (Zustand)
├── lib/                        # 라이브러리 설정
├── utils/                      # 유틸 함수
├── theme/                      # 디자인 토큰
└── types/                      # 타입
```

### 📌 폴더 규칙

| 대상              | 규칙                                                                                                                                        |
| :---------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| `app/`            | **라우트 파일만** 둡니다. 실제 화면은 `screens/{도메인}/`에서 가져와 연결합니다.                                                            |
| `app/_layout.tsx` | **첫 화면은 인증 상태에 따라 갈립니다.** 비로그인 → `(auth)` · 온보딩 미완료 → `(onboarding)` · 완료 → `(app)` (`Stack.Protected`)          |
| `_` 접두사        | 화면이 아닌 보조 코드로, 쓰는 곳 가까이 둡니다(co-location). `screens/{도메인}/_*`는 그 도메인 전용, `screens/_*`는 여러 도메인 공용입니다. |
| `__tests__/`      | 테스트는 **대상 파일 옆**에 둡니다.                                                                                                         |

<br />

## 🤝 협업 컨벤션

### 커밋

`[태그] 커밋 내용` &nbsp;예) `[FEAT] 로그인 화면 소셜 로그인 버튼 추가`

| 태그       | 설명                     | 태그      | 설명                                 |
| :--------- | :----------------------- | :-------- | :----------------------------------- |
| `FEAT`     | 새로운 기능 구현         | `DEL`     | 불필요한 코드·파일 삭제              |
| `FIX`      | 버그·오류 해결           | `RENAME`  | 파일 이름 변경                       |
| `MOD`      | 코드·내부 파일 수정      | `DOCS`    | README · CodeRabbit · 하네스         |
| `REFACTOR` | 전면 수정                | `TEST`    | 테스트 코드                          |
| `UI`       | UI 작업                  | `BUILD`   | 빌드 관련                            |
| `STYLE`    | 색상·픽셀 값 등 스타일링 | `COMMENT` | 주석 관련                            |
| `ASSET`    | 리소스 관련              | `CHORE`   | 버전 · 패키지 구조 · 라이브러리 설치 |

### 브랜치

`태그(소문자)/지라 티켓번호-작업내용` &nbsp;예) `docs/DCK-262-readme`

- 이슈 폼으로 이슈를 만들면 GitHub Actions가 Jira 하위 작업과 브랜치를 함께 만듭니다.
- 기본 브랜치는 `dev`이며, PR마다 CI(lint · format · typecheck · expo-doctor)와 CodeRabbit 리뷰를 거친 뒤 머지합니다.

### 네이밍

| 대상                    | 컨벤션                       | 예시                               |
| :---------------------- | :--------------------------- | :--------------------------------- |
| 폴더 · 파일             | kebab-case                   | `user-card.tsx`, `format-date.ts`  |
| 훅 · 스토어 · 타입 파일 | `use-` · `-store` · `.types` | `use-debounce.ts`, `auth-store.ts` |
| 컴포넌트 · 타입         | PascalCase                   | `UserCard`, `UserCardProps`        |
| 함수 · 변수             | camelCase                    | `getUserInfo`, `selectedDate`      |
| 상수                    | UPPER_SNAKE_CASE             | `MAX_RETRY_COUNT`                  |
| boolean                 | `is` · `has` · `can`         | `isLoading`, `hasError`            |
| 이벤트 핸들러           | 정의 `handle` · props `on`   | `handlePress` / `onPress`          |

> import는 절대 경로(`@/`)를 사용합니다.

<br />

## 🔑 환경 변수

`.env.example`을 `.env`로 복사해 값을 채웁니다.

| 변수                               | 설명                                                     |
| ---------------------------------- | -------------------------------------------------------- |
| `EXPO_PUBLIC_API_BASE_URL`         | API 서버 호스트 (`/api/v1` 제외)                         |
| `EXPO_PUBLIC_POSTHOG_KEY`          | PostHog 프로젝트 키, 비워 두면 이벤트를 보내지 않음      |
| `EXPO_PUBLIC_KAKAO_NATIVE_APP_KEY` | 카카오 네이티브 앱 키, 비워 두면 카카오 로그인 없이 빌드 |

> `EXPO_PUBLIC_` 값은 앱 번들에 그대로 포함되므로 공개돼도 되는 값만 둡니다.

<br />

## 👥 팀원

| <img src="https://github.com/yewon20804.png" width="200" height="200"/> | <img src="https://github.com/peisonger.png" width="200" height="200"/> |
| :---------------------------------------------------------------------: | :--------------------------------------------------------------------: |
|        김예원 <br/> [@yewon20804](https://github.com/yewon20804)        |        배송이 <br/> [@peisonger](https://github.com/peisonger)         |
|                            **Frontend Lead**                            |                              **Frontend**                              |
