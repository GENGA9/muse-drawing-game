# 코드와 자료의 라이선스

| 묶음에 포함된 내용 | 출처와 라이선스 상태 |
| --- | --- |
| 화면·서버 코드, 스타일과 아이콘, SQL | [MIT](LICENSE) |
| 뮤즈 표정 그림 | 뮤즈 표정 자료. 아래 사용 조건을 따릅니다. |
| 뮤즈 장면 그림·영상(든 묶음만) | 뮤즈 장면 자료. 아래 사용 조건을 따릅니다. |
| 기존 제시어와 뮤즈 대사 | Muse_avatar 프로젝트. 아래 사용 조건을 따릅니다. |
| 새 제시어 | 저장소 주인이 제공한 제시어 목록 |
| 영어·일본어 대사와 제시어 | 위의 대사와 제시어를 옮기고 그 언어에 맞게 고친 것. 아래 사용 조건을 따릅니다. |
| 소개 문서의 화면 사진 | 이 게임의 화면. 아래 사용 조건을 따릅니다. |
| 타이틀의 제목 글자 그림 | Gaegu, Shantell Sans, Yomogi 글꼴의 윤곽을 바탕으로 만든 것. 아래 '제목 글자'를 봅니다. |

뮤즈 표정 그림, 장면 그림·영상, 대사, 제시어, 화면 사진에는 MIT 라이선스가 적용되지 않습니다. 이 게임을 설치해 즐기는 데만 사용할 수 있으며, 따로 떼어 재배포하거나 다른 작품에 사용할 수 없습니다.

| 묶음 안의 경로 | 자료 |
| --- | --- |
| `client/src/portraits/*.webp` | 뮤즈 표정 그림 |
| `client/src/art/drawing/*.webp`, `*.mp4` | 뮤즈 장면 그림·영상 |
| `client/src/viewer/home/drawing/drawing-lines.json`, `drawing-lines-en.json`, `drawing-lines-ja.json` | 뮤즈 대사 |
| `client/src/viewer/home/drawing/my-words.ts`, `server/src/drawing-words.ts` | 기존 제시어와 인정 답안 |
| `client/src/viewer/home/drawing/new-words.ts`, `server/src/drawing-word-list.ts` | 새 제시어와 인정 답안 |
| `client/src/viewer/home/drawing/words-en.ts`, `words-ja.ts`, `server/src/drawing-words-en.ts`, `drawing-words-ja.ts` | 영어·일본어 제시어와 인정 답안 |
| `server/src/drawing-prompt.ts`, `drawing-language-en.ts`, `drawing-language-ja.ts` | 대사 예시와 그림 부탁에 쓰는 예시 제시어 |
| `client/src/viewer/home/drawing/test-pictures.ts`, `language-en.ts`, `language-ja.ts` | 연결 시험용 제시어 |
| `docs/images/*.webp` | 소개 문서의 화면 사진 |
| `client/src/viewer/home/drawing/title-lettering-paths.ts` | 타이틀의 제목 글자 그림(SVG) |

## 제목 글자

타이틀의 제목 글자 그림은 아래 글꼴에서 글자 윤곽을 가져와 크기·자간·행간을 조정하고, 글자별 각도와 높이, 크레파스 결을 더해 만든 것입니다. 세 글꼴은 모두 [SIL Open Font License 1.1](https://openfontlicense.org)로 공개되어 있습니다.

| 제목 언어 | 글꼴 | 저작권 표시 | 라이선스 전문 |
| --- | --- | --- | --- |
| 한국어 | Gaegu Bold | Copyright 2018 The Gaegu Project Authors | [OFL 1.1](https://github.com/google/fonts/blob/main/ofl/gaegu/OFL.txt) |
| 영어 | Shantell Sans | Copyright 2022 The Shantell Sans Project Authors (https://github.com/arrowtype/shantell-sans) | [OFL 1.1](https://github.com/google/fonts/blob/main/ofl/shantellsans/OFL.txt) |
| 일본어 | Yomogi Regular | Copyright 2020 The Yomogi Project Authors (https://github.com/satsuyako/YomogiFont), all rights reserved. | [OFL 1.1](https://github.com/google/fonts/blob/main/ofl/yomogi/OFL.txt) |

외부 코드, 글꼴 파일, 외부 게임 자료를 따로 배포하지 않습니다. 화면의 글은 기기의 시스템 글꼴로 보이고, 타이틀의 제목만 위의 글자 그림을 씁니다. React, Space SDK, Drizzle은 설치 대상 스페이스가 제공하는 런타임입니다. 이 묶음에는 해당 패키지의 배포 파일을 넣지 않습니다.
