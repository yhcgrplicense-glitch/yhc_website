# YHC GROUP Website — 개발자 인수인계 문서

이 문서는 사이트를 인수한 개발자가 파일 구조와 렌더링 흐름을 빠르게 파악하고, 작업 목록·이미지·페이지 기능을 안전하게 수정할 수 있도록 정리한 안내서입니다.

## 프로젝트 개요

- **형태:** 정적 멀티페이지 웹사이트
- **배포:** GitHub Pages, 저장소 루트의 HTML 파일을 서비스
- **클라이언트 코드:** 바닐라 HTML, CSS, JavaScript 모듈
- **빌드 도구 / 패키지 설치:** 별도 빌드 단계나 패키지 매니저 설정 없이 브라우저가 ES modules를 직접 불러옵니다.
- **라이브 사이트:** https://yhcgrplicense-glitch.github.io/yhc_website/

## 파일 구조

| 파일 | 역할 |
| --- | --- |
| `index.html` | 홈 화면 뼈대 |
| `about.html` | About 화면 뼈대 |
| `work.html` | Work 화면 뼈대. 카드 목록은 JavaScript에서 생성 |
| `project.html` | 프로젝트 상세 화면 뼈대. 내용은 URL 파라미터에 따라 생성 |
| `contact.html` | 문의 폼과 Contact 화면 |
| `site.js` | 공통 푸터, 언어 전환, 페이지별 렌더 함수 연결, 문의 폼 동작, 홈 갤러리 생성 |
| `pages.js` | About, Work, Project 화면 렌더링 및 Work 카테고리 데이터 |
| `projects.js` | 프로젝트 상세 페이지의 제목, 크레딧, 이미지와 설명 데이터 |
| `gallery.js` | 홈 화면 카드 데이터(이미지 파일, 표시 높이, 대체 텍스트, 연결 프로젝트) |
| `about-logos.js` | About 화면 클라이언트 로고 배치 데이터 |
| `mobile.js` | 좁은 화면 메뉴와 언어 선택 UI |
| `style.css` | 공통 레이아웃, 반응형 규칙, 카드 및 인터랙션 스타일 |
| `assets/` | 로고, 작품 이미지, 아이콘 등 정적 리소스 |

## 페이지 초기화와 URL 상태

각 HTML 파일은 화면에 필요한 기본 컨테이너를 두고 `site.js`, `mobile.js`를 ES module로 불러옵니다. `site.js`는 `body`의 페이지 클래스를 기준으로 해당 페이지 렌더링을 선택합니다. Work와 Project 내용은 `pages.js`의 `renderWork()`와 `renderProject()`가 생성합니다.

- 한국어는 `?lang=ko`로 표시합니다. 쿼리 파라미터가 없으면 영어를 표시합니다.
- Work 카테고리는 `?category=media`, `?category=production`, `?category=spatial`, `?category=contribution`을 사용합니다. Media art는 기본 카테고리라 URL에서 `category`를 생략할 수 있습니다.
- 프로젝트 상세는 `project.html?id=<project-id>` 형식이며 `<project-id>`는 `projects.js`의 키입니다.
- 페이지는 별도 빌드 없이 정적 파일로 배포됩니다. 로컬에서 확인할 때도 ES module을 지원하는 로컬 HTTP 서버를 사용하세요. `file://` 직접 열기는 모듈 로딩 정책 때문에 동작하지 않을 수 있습니다.

## Work 항목 추가 및 수정

### 데이터 위치

Work 카드 데이터는 `pages.js`의 `workFrames`에 있습니다. 파일 안쪽에 초기 작업 목록 선언이 있고, **파일 하단의 Current categorized work inventory 블록에서 네 카테고리를 다시 대입합니다. 현재 화면에 사용하는 목록을 바꿀 때는 파일 하단의 마지막 `workFrames.media`, `workFrames.production`, `workFrames.spatial`, `workFrames.contribution` 정의를 수정하세요.**

### 이미지가 있는 카드

기본 형식은 다음과 같습니다.

```js
['image-file.jpg', '2026 Project title', 'project-id']
```

선택적으로 네 번째 값에 이미지 자르기 값을 넣을 수 있습니다.

```js
['image-file.jpg', 'Project title', 'project-id', [width, height, left, top]]
```

이미지 경로는 `./assets/`를 기준으로 파일명만 적습니다. `project-id`는 `projects.js`에 실제로 존재하는 키여야 상세 페이지 링크가 만들어집니다. 상세 페이지 없이 이미지만 노출하려면 세 번째 값에 `null`을 사용하고, 이미지도 아직 없으면 아래의 객체형 플레이스홀더를 사용합니다.

### 이미지 없는 카드(임시 플레이스홀더)

```js
{ ko: '2026 작업명', en: '2026 Project title', categories: ['media'] }
```

카테고리는 `media`, `production`, `spatial`, `contribution` 중 하나입니다. 카드 제목은 데스크톱에서 hover 시 보이고, 터치 기기에서는 상시 보이도록 CSS가 처리합니다. 플레이스홀더는 실제 이미지가 준비될 때까지 유지하는 회색 상자입니다.

### 이미지 오류 처리

이미지 로드에 실패하면 `renderWork()`의 `error` 핸들러가 해당 이미지를 회색 플레이스홀더로 교체합니다. 링크가 연결된 카드라도 `projects.js`에 해당 ID가 없으면 상세 페이지 링크를 만들지 않습니다. 새 항목을 추가한 뒤 제목, 이미지 경로, 카테고리, 상세 ID가 의도한 값인지 함께 확인하세요.

## 프로젝트 상세 페이지 수정

`projects.js`에서 항목을 추가하거나 해당 ID의 데이터를 수정합니다.

```js
'project-id': {
  title: 'PROJECT TITLE',
  credits: [['Date', '2026'], ['Venue', 'Seoul']],
  media: [['image-file.jpg', 810]],
  info: [['WHAT WE DID', 'Project description']],
  articleHeight: 500,
  footerHeight: 600,
  production: false
}
```

- `media`의 첫 번째 항목은 대표 이미지, 나머지는 상세 본문 이미지입니다.
- 각 미디어 항목의 첫 두 값은 파일명과 기준 높이입니다. 필요하면 크롭 값을 뒤에 추가합니다.
- 카드에 연결하려는 ID와 `projects.js`의 키는 정확히 일치해야 합니다.
- 프로젝트를 제작 카테고리로 분류해야 하는 경우 `production: true`를 지정합니다.

## 홈 갤러리 수정

홈의 카드 데이터는 `gallery.js`의 4개 열 배열에 있습니다. 항목 형식은 `[number, file, height, alt, projectId]`입니다. `projectId`는 `projects.js` 키이며, 값이 없으면 이미지 전용 상세 화면으로 연결됩니다. 일부 카드의 정밀 크롭은 `style.css`에서 카드의 `data-id` 선택자로 별도 지정되어 있으므로, 해당 카드 ID나 비율을 바꿀 때 크롭 규칙도 확인하세요.

## 문의 폼과 공통 UI

- Contact 필드와 `required` 검증은 `contact.html`에 있습니다.
- 제출 이벤트는 `site.js`에 있습니다. 폼 값과 동의 상태를 검사한 뒤 메일 초안을 `mailto:`로 엽니다. 서버로 폼 데이터를 보내는 API는 사용하지 않습니다.
- 언어 문자열과 페이지 URL 동기화는 `site.js`에서 처리합니다. HTML 텍스트나 라벨을 변경하면 언어별 렌더 결과도 확인하세요.
- 모바일 메뉴와 터치 화면 언어 선택은 `mobile.js`에서 처리합니다.
- 모든 페이지의 공통 스타일과 반응형 규칙은 `style.css`에 둡니다.

## 이미지 및 스타일 수정 시 확인 사항

1. 이미지 파일을 `assets/`에 넣고 대소문자를 포함한 실제 파일명과 데이터의 파일명이 일치하는지 확인합니다.
2. Work 이미지 크롭은 `pages.js` 데이터의 네 번째 인수와 `.page-photo` 규칙을 확인합니다.
3. 카드 배경과 이미지 변형은 `style.css`의 `.work-card`, `.page-photo`, 관련 Work override 규칙을 확인합니다. 현재 Work 사진은 원근/변형 없이 평면으로 표시되며, 회색 배경은 이미지 없는 `.work-card-placeholder`에만 필요합니다.
4. 데스크톱과 좁은 화면에서 이미지 잘림, hover/터치 제목 표시, 링크 동작을 각각 확인합니다.
5. 동작 확인은 **Home, 네 Work 카테고리, 프로젝트 상세, About, Contact** 순서로 수행합니다.

## 캐시 및 배포

HTML의 CSS/JS `<script>` 및 `<link>` URL에는 캐시 갱신용 쿼리 버전 문자열이 붙어 있습니다. 변경 사항이 배포 후에도 오래된 CSS나 JS로 보일 때 해당 참조의 버전 문자열을 갱신하세요. GitHub Pages 배포 상태는 저장소의 **Actions**에서 확인할 수 있습니다.

## 수정 시 유의점

- 공통 헤더/푸터 구조와 class 이름을 바꾸면 여러 페이지의 `site.js`, `mobile.js`, `style.css`가 함께 영향을 받습니다.
- 이미지 파일명은 저장소에 있는 실제 이름과 일치해야 합니다. 대소문자 차이도 배포 환경에서 파일을 찾지 못하게 할 수 있습니다.
- 프로젝트 ID와 Work 카드 링크는 `projects.js`와 `pages.js`에서 함께 관리합니다.
- 이 프로젝트에는 별도 자동 테스트나 빌드 스크립트가 없습니다. 주요 변경 후에는 브라우저에서 실제 페이지 흐름을 직접 확인하세요.
