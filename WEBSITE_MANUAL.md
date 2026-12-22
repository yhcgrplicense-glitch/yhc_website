# YHC GROUP Website 매뉴얼

사이트의 주요 파일과 화면 구성, 작업 데이터가 어디서 어떻게 만들어지는지 설명합니다.

## 프로젝트 구성

정적 HTML, CSS, JavaScript 모듈로 구성되어 있고 GitHub Pages에서 배포합니다. 별도 빌드 도구는 없습니다.

| 파일 | 역할 |
| --- | --- |
| `index.html`, `about.html`, `work.html`, `project.html`, `contact.html` | 각 페이지의 기본 HTML 구조 |
| `site.js` | 페이지 초기화, 공통 푸터와 언어 처리, 홈 갤러리, Contact 폼 |
| `pages.js` | About, Work, Project 화면 생성 및 Work 카드 데이터 |
| `projects.js` | 프로젝트 상세 제목, 크레딧, 이미지, 설명 |
| `gallery.js` | 홈 이미지 카드 데이터 |
| `about-logos.js` | About 클라이언트 로고 배치 |
| `mobile.js` | 모바일 메뉴와 터치 화면 언어 선택 |
| `style.css` | 레이아웃, 카드 스타일, 반응형 규칙 |
| `assets/` | 로고, 이미지, 아이콘 |

## 화면과 데이터 연결

HTML은 화면 컨테이너를 제공하고 `site.js`가 페이지별 콘텐츠를 연결합니다. Work와 프로젝트 상세 내용은 `pages.js`의 `renderWork()`와 `renderProject()`가 데이터를 읽어 생성합니다. 한국어 화면은 `?lang=ko`를 사용합니다. Work 카테고리는 `media`, `production`, `spatial`, `contribution`이며, 예를 들어 `work.html?lang=ko&category=contribution`으로 열 수 있습니다. 상세 페이지 주소의 `id`는 `projects.js`의 프로젝트 키와 일치해야 합니다.

## Work 카드 수정

현재 카테고리별 카드 목록은 `pages.js` 하단의 `workFrames.media`, `workFrames.production`, `workFrames.spatial`, `workFrames.contribution`에 있습니다. 파일 위쪽에도 초기 목록이 있으므로 실제 목록을 수정할 때는 하단의 최종 정의를 사용합니다.

이미지 카드 형식:

```js
['image-file.jpg', 'Project title', 'project-id']
```

이미지 파일은 `assets/`에 넣고 파일명만 씁니다. 세 번째 값은 `projects.js`의 키와 일치하면 상세 페이지로 연결됩니다. 이미지만 보여줄 때는 세 번째 값에 `null`을 지정합니다. 크롭이 필요하면 네 번째 값으로 `[width, height, left, top]`을 추가합니다.

이미지가 없는 항목은 다음 형식이며 회색 임시 카드로 표시됩니다.

```js
{ ko: '작업명', en: 'Project title', categories: ['contribution'] }
```

데스크톱에서 마우스를 올리면 제목이 보이고, 터치 기기에서는 제목이 표시됩니다. 이미지 파일이 로드되지 않을 때도 임시 카드로 바뀝니다.

## 상세 페이지와 홈 갤러리

`projects.js`의 `media` 첫 이미지는 상세 페이지 대표 이미지이며 뒤에 추가 이미지를 둘 수 있습니다. 홈 카드 데이터는 `gallery.js`의 4개 열 배열에 있습니다. 일부 홈 카드의 세부 크롭은 `style.css`에서 카드 ID로 지정합니다.

## 스타일과 기능

Work 카드와 임시 상자는 `style.css`의 `.work-card`, `.work-card-placeholder` 규칙을 사용합니다. 이미지가 있는 카드에는 별도 회색 바탕이 없고, 이미지 없는 임시 상자는 회색으로 표시됩니다. Work 이미지는 원근이나 기울어짐 없이 평면으로 보이도록 설정되어 있습니다. 모바일 메뉴는 `mobile.js`에 있습니다.

Contact 입력 항목은 `contact.html`, 제출 처리는 `site.js`에 있습니다. 제출 시 입력 내용을 `mailto:` 메일 초안으로 열며 서버 전송 API는 없습니다.

## 배포

GitHub Pages가 저장소 루트 파일을 배포합니다. HTML의 CSS/JavaScript 주소에 붙은 버전 쿼리는 브라우저 캐시 갱신에 사용합니다. 배포 상태는 GitHub 저장소의 **Actions**에서 확인할 수 있습니다.
