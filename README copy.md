# 기본 과제

### 1. 반응형 웹사이트
모바일, 태블릿, 데스크톱 등 모든 환경에서 레이아웃이 최적화되어 보인다.

[프로젝트 컴포넌트](src/components/projects/Projects.tsx)

```tsx
<section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
```

[헤더 컴포넌트](src/components/Header.tsx)

```tsx
<div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
```

### 2. 인터랙티브 UI
다크 모드 토글, 햄버거 메뉴, 부드러운 스크롤, 스크롤 애니메이션 등 사용자와 상호작용하는 기능이 동작한다.

|기능|컴포넌트|
|---|---|
| 다크모드 | [버튼](src/components/buttons/ToggleColorModButton.tsx) |
| 햄버거 메뉴 | [버튼](src/components/buttons/HamburgerButton.tsx) |
| 부드러운 스크롤 | [스크롤](src/components/common/SmoothScroll.tsx) |
| 스크롤 애니메이션 | [탑 버튼](src/components/buttons/TopButton.tsx) |

### 3. 연락 폼

[Contact 컴포넌트](src/components/contact/Contact.tsx)

[폼 유효성 검사 함수](src/components/contact/validateForm.ts)

### 4. 외부 API 연동
GitHub API에서 본인의 저장소 목록을 가져와 Projects 섹션에 동적으로 렌더링한다.

[프로젝트 스토어](src/store/StoreMyGitRepo.ts)

[프로젝트 컴포넌트](src/components/projects/Projects.tsx)

로딩/에러/빈 상태가 UI로 표현된다.

[상태 표시 컴포넌트](src/components/common/StateView.tsx)

### 5. 상태 유지
다크 모드 설정이 로컬스토리지에 저장되어, 새로고침 후에도 유지된다.

[색상모드 스토어(zustand, persist)](src/store/StoreColorMode.ts)

### 6. 배포
GitHub Pages로 배포되어 외부에서 접속 가능한 URL이 존재한다.

[배포 주소](https://ivex0002.github.io/codyssey_1-1_AboutMeWeb)

[GitHub actions](.github/workflows/deploy.yml)

- 베이스 주소 설정

[vite.config.ts](vite.config.ts)

```ts
// 저장소 이름
// "/~~/"
base: "/codyssey_1-1_AboutMeWeb/",
```

[app.tsx](src/App.tsx)

```tsx
// 저장소 이름을 기준으로 github page가 배포되기 때문에 basename 필수
<BrowserRouter basename="/codyssey_1-1_AboutMeWeb">
```

- 베이스 주소 반영한 실제 사용부

[네비게이션 이동 컴포넌트](src/components/common/MyMenu.tsx)

```tsx
import { Link } from "react-router-dom";
// <a/> 태그는 base 주소 미적용 => <Link/> 태그로 교체
<Link to={path} className="my-menu-item" onClick={() => onClick?.()}>
```

# 보너스 과제

### 1. 프로젝트 필터링

[프로젝트 컴포넌트](src/components/projects/Projects.tsx)

[프로젝트 스토어](src/store/StoreMyGitRepo.ts)

[언어 선택 드롭다운 컴포넌트](src/components/projects/LanguagesDropdown.tsx)

스토어에서 요청 처리 및 변수 저장, 현재 선택 가능한 드롭다운 메뉴 배열 관리

드롭다운에선 스토어의 `currentPageLangs` 참조

선택된 언어의 프로젝트는 `Projects` 컴포넌트에서 시각적으로 강조 처리

### 2. 타이핑 효과

[Hero 컴포넌트](src/components/Hero.tsx)

[타이핑 효과용 유틸 함수](src/components/common/useTypewriter.ts)

`useState` 를 활용해 문자열에서 한 글자 씩 배출

### 3. 폼 실제 전송

[Contact 컴포넌트](src/components/contact/Contact.tsx)

[emailjs 링크(로그인 필요)](https://dashboard.emailjs.com/admin)

기본적으론 .env 파일 및 github secrets, actions 에 관리하는게 맞으나, 공용 pc를 사용하는 교육장 특성 상 불가피하게 `EMAILJS_CONFIG` 객체로 필수적인 키들을 저장함

### 4. 시스템 다크 모드 감지

[색상모드 스토어](src/store/StoreColorMode.ts)

```ts
function getSystemColorMode(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}
```
```ts
// 초기값 설정시 시스템 테마를 입력
// 유효하지 않은 테마일땐 기본적으로 "light"
colorMode: getSystemColorMode(),
```
