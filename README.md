# 정지인 | 백엔드 개발자 포트폴리오

백엔드 개발자 정지인의 포트폴리오 겸 이력서 사이트입니다. 프로젝트에서 무엇을 왜 고쳤는지를 근거와 함께 정리하고, 활동·수상·학력 이력을 한 페이지에 담았습니다.

**👉 https://www.jiin.dev**

![링크 미리보기 이미지](assets/og.png)

프레임워크나 빌드 도구 없이 `index.html`·`styles.css`·`script.js`만으로 동작하는 정적 사이트입니다.

## 페이지 구성

| 섹션 | 내용 |
|---|---|
| 히어로 (`#top`) | 한 줄 소개와 연락처(메일·GitHub·velog·LinkedIn) |
| 핵심 역량 (`#skills`) | 실제 조건에서 다시 잰 개선 사례 3건 |
| 활동 (`#activities`) | 잇타 10기, 멋쟁이사자처럼 인천대 13·14기, 졸업작품 뽀송이 |
| 수상 (`#awards`) | 학산도서관 서비스 아이디어 공모전 등 |
| 프로젝트 (`#projects`) | Toggle, Me! · Desyp · Pick Eat · 뽀송이의 문제·해결·결과 |
| 학력 · 자격 (`#education`) | 인천대학교 정보통신공학과, 컴퓨터공학 부전공, 정보처리기사·SQLD |
| 스킬 (`#stack`) | 언어·프레임워크·인프라 |
| 취미 (`#hobby`) | 풋살, 러닝, 야구 시청 |
| 방명록 (`#guestbook`) | giscus 댓글 (설정이 채워졌을 때만 표시) |
| 연락처 (`#contact`) | 메일과 SNS 링크 |

## 파일 구조

```text
index.html    전체 페이지 (섹션별 마크업, 메타 태그·구조화 데이터)
styles.css    레이아웃·타이포그래피·반응형 스타일
script.js     모바일 메뉴, 현재 섹션 표시, 등장 애니메이션, 인쇄 대비, giscus 방명록
assets/       증명사진, 프로젝트 스크린샷·시연 영상, 링크 미리보기 이미지
favicon.svg   파비콘
robots.txt    검색 로봇 정책과 sitemap 위치
sitemap.xml   검색엔진 제출용 사이트맵
```

## 로컬에서 확인하기

`index.html`을 브라우저로 바로 열어도 되고, 상대 경로와 스크립트를 실제 배포와 같게 보려면 간단한 서버로 엽니다.

```bash
python3 -m http.server 8000
# 또는
npx serve .
```

`http://localhost:8000`에서 확인합니다.

## 내용 수정하기

- **글 내용**: `index.html`에서 해당 섹션(`#skills`, `#activities`, `#projects` 등)의 블록을 고칩니다.
- **색·간격**: `styles.css` 맨 위 `:root`의 변수(`--accent`, `--surface`, `--header` 등)를 바꾸면 사이트 전체에 반영됩니다.
- **검색·공유 미리보기**: `<head>`의 `title`, `description`, `og:*`, `canonical`과 JSON-LD 구조화 데이터를 함께 고칩니다.
- **방명록**: `script.js` 맨 위 `GISCUS`의 `repoId`·`categoryId`가 비어 있으면 섹션이 숨겨집니다. [giscus.app](https://giscus.app)에서 받은 값으로 채우면 켜지고, 댓글 스레드는 `data-term: guestbook`으로 고정되어 있습니다.
- **인쇄**: 브라우저 인쇄(Ctrl/Cmd+P) 시 접혀 있던 항목이 자동으로 펼쳐져 이력서 형태로 출력됩니다.

## 배포

빌드 산출물이 없으므로 파일을 그대로 올리면 됩니다. 현재 `https://www.jiin.dev`는 Vercel에서 호스팅되고 있으며, 기본 브랜치(`main`) 내용이 반영되면 배포됩니다. `index.html`에는 Vercel Web Analytics 스크립트가 포함되어 있습니다.
