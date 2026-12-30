# Heewon You | SAP ERP Developer Portfolio

https://youheewon.github.io/sap-erp-portfolio/

SAP E2E 프로세스 설계와 ABAP, RAP 개발 프로젝트를 정리한 포트폴리오입니다. 한국어와 영어로 볼 수 있습니다.

Portfolio of SAP end-to-end process design, ABAP and RAP projects, available in Korean and English.

## 프로젝트

| 프로젝트 | 구분 |
| --- | --- |
| [농심 E2E](https://youheewon.github.io/sap-erp-portfolio/#/projects/nongshim-e2e) | 학내 6인 팀 프로젝트, PM |
| [현대트랜시스 E2E](https://youheewon.github.io/sap-erp-portfolio/#/projects/transys-e2e) | 학내 6인 팀 프로젝트, PM |
| [RAP SD O2C](https://youheewon.github.io/sap-erp-portfolio/#/projects/rap-sd-o2c) | 개인 프로젝트 |
| [ABAP 렌터카](https://youheewon.github.io/sap-erp-portfolio/#/projects/abap-rental) | 개인 프로젝트 |
| [KT SafeLine](https://youheewon.github.io/sap-erp-portfolio/#/projects/kt-safeline) | 6인 팀 프로젝트, Flutter 프론트엔드 |

농심과 현대트랜시스 프로젝트는 공개 자료를 바탕으로 한 학내 프로젝트이며, 실제 기업에 구축한 시스템이 아닙니다.

## 구조

빌드 도구 없이 HTML, CSS, JavaScript로 만들었고 GitHub Pages로 배포합니다.

```text
index.html             공통 틀, 링크 미리보기 정보
app.js                 페이지 이동, 언어 및 테마 전환
style.css              공통 스타일
project-gallery.css    프로젝트 상세 페이지 스타일
pages/                 한국어 페이지
pages/en/              영어 페이지
assets/projects/       프로젝트 화면
assets/thumbs/         프로젝트 목록 사진
assets/link-preview.png  링크 공유용 이미지
```

내용을 고칠 때는 `pages/`와 `pages/en/`의 같은 파일을 함께 수정합니다.

## 로컬 확인

`python -m http.server 8000`을 실행한 뒤 http://localhost:8000/ 에 접속합니다.
