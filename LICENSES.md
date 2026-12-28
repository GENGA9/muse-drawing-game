# 코드와 자료의 라이선스

| 묶음에 포함된 내용 | 출처와 라이선스 상태 |
| --- | --- |
| 화면·서버 코드, 스타일과 아이콘, SQL | [MIT](LICENSE) |
| 뮤즈 표정 그림 | 뮤즈 표정 자료. 아래 사용 조건을 따릅니다. |
| 뮤즈 장면 그림·영상(든 묶음만) | 뮤즈 장면 자료. 아래 사용 조건을 따릅니다. |
| 기존 제시어와 뮤즈 대사 | Muse_avatar 프로젝트. 아래 사용 조건을 따릅니다. |
| 새 제시어 | 저장소 주인이 제공한 제시어 목록 |

뮤즈 표정 그림, 장면 그림·영상, 대사, 제시어에는 MIT 라이선스가 적용되지 않습니다. 이 게임을 설치해 즐기는 데만 사용할 수 있으며, 따로 떼어 재배포하거나 다른 작품에 사용할 수 없습니다.

| 묶음 안의 경로 | 자료 |
| --- | --- |
| `client/src/portraits/*.webp` | 뮤즈 표정 그림 |
| `client/src/art/drawing/*.webp`, `*.mp4` | 뮤즈 장면 그림·영상 |
| `client/src/viewer/home/drawing/drawing-lines.json` | 뮤즈 대사 |
| `client/src/viewer/home/drawing/my-words.ts`, `server/src/drawing-words.ts` | 기존 제시어와 인정 답안 |
| `client/src/viewer/home/drawing/new-words.ts`, `server/src/drawing-word-list.ts` | 새 제시어와 인정 답안 |
| `server/src/drawing-prompt.ts` | 대사 예시와 그림 부탁에 쓰는 예시 제시어 |
| `client/src/viewer/home/drawing/test-pictures.ts` | 연결 시험용 제시어 |

외부 코드, 글꼴 파일, 외부 게임 자료를 따로 배포하지 않습니다. 화면은 기기의 시스템 글꼴을 사용합니다. React, Space SDK, Drizzle은 설치 대상 스페이스가 제공하는 런타임입니다. 이 묶음에는 해당 패키지의 배포 파일을 넣지 않습니다.
