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

`pages.js`의 `works`에 작품당 한 줄을 추가합니다. All과 각 카테고리는 이 목록에서 자동으로 만들어집니다. 여러 분야에 해당하는 작품은 `categories`에 분야를 함께 적습니다.

```js
{ home: 64, ko: '2021 SWRY — WAITED 뮤직비디오 예술감독', en: '2021 SWRY — WAITED Music Video, Art Direction', project: 'waited', file: 'waited-3.jpg', categories: ['production'] }
```

- `home`은 홈 카드 번호입니다. 기존 카드가 있다면 그 번호를 쓰고, 새 작품은 사용하지 않은 번호를 지정합니다. 같은 작품의 기존 사진 카드는 모두 유지합니다.
- `gallery.js`의 `galleryColumns()`가 홈에 없는 작품을 기존 카드 뒤에 회색 제목 카드로 추가합니다. 글자 없는 썸네일을 확보하면 같은 번호로 `columns`에 등록합니다.
- `project`는 `projects.js`의 상세 페이지 키입니다. 기존 사진 단독 페이지로 연결할 때는 `photo`에 사진 카드 번호를 적습니다. 둘 다 없으면 홈에서 해당 Work 카테고리의 작품 위치로 이동합니다.
- `file`은 Work 카드에 쓸 이미지 파일명입니다. 생략하면 제목이 있는 회색 카드가 표시됩니다. 합본은 `productionPhotos`에 정의된 장면 번호와 영역을 확인합니다.
- `en`은 기본 제목이며 `ko`를 추가하면 한국어 화면에서 사용합니다. 연도가 확인되면 제목 첫머리에 네 자리로 적습니다.

## 상세 페이지와 홈 갤러리

`projects.js`의 `media` 첫 이미지는 상세 페이지 대표 이미지이며 뒤에 추가 이미지를 둘 수 있습니다. 홈 카드 데이터는 `gallery.js`의 4개 열 배열에 있습니다. 일부 홈 카드의 세부 크롭은 `style.css`에서 카드 ID로 지정합니다.

## 스타일과 기능

Work 카드와 임시 상자는 `style.css`의 `.work-card`, `.work-card-placeholder` 규칙을 사용합니다. 이미지가 있는 카드에는 별도 회색 바탕이 없고, 이미지 없는 임시 상자는 회색으로 표시됩니다. Work 이미지는 원근이나 기울어짐 없이 평면으로 보이도록 설정되어 있습니다. 모바일 메뉴는 `mobile.js`에 있습니다.

Contact 입력 항목은 `contact.html`, 제출 처리는 `site.js`에 있습니다. 제출 시 입력 내용을 `mailto:` 메일 초안으로 열며 서버 전송 API는 없습니다.

## 배포

GitHub Pages가 저장소 루트 파일을 배포합니다. HTML의 CSS/JavaScript 주소에 붙은 버전 쿼리는 브라우저 캐시 갱신에 사용합니다. 배포 상태는 GitHub 저장소의 **Actions**에서 확인할 수 있습니다.
