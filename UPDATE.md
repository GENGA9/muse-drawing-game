# 기록을 보존하며 업데이트

`<REPO>`는 받아 둔 저장소, `<SPACE>`는 설치된 게임 스페이스, `<BACKUP>`은 아직 없는 백업 폴더의 절대 경로입니다. 이 게임의 스페이스 폴더와 슬러그를 확인합니다. 확인 창이 뜨면 내용을 사용자에게 보여 주고 답을 기다립니다. 사용자에게는 사용자가 쓰는 언어로 답합니다.

`<SPACE>/client/src/install-language.ts`는 영어·일본어로 설치할 때 넣은 파일입니다. 새 판에 같은 파일이 없어 업데이트하거나 새 폴더로 받아도 설치 언어가 유지되므로 지우지 않습니다. 이 파일이 없는 설치는 한국어로 나옵니다. 언어를 바꾸려면 게임 타이틀의 언어 선택에서 고릅니다.

## 1. 설치된 판 확인

커밋을 설치 기록과 대조합니다. 커밋이 다르거나 알려진 틀 파일(`main.tsx`, `api.ts`, `spaceTarget.ts`, `theme.css`, `install-language.ts`) 외에 소스 차이가 있으면 멈추고 차이를 알립니다.

```sh
git -C "<REPO>" log -1 --format=%H
```

```sh
diff -rq "<REPO>/client/src" "<SPACE>/client/src"
```

```sh
diff -rq "<REPO>/server/src" "<SPACE>/server/src"
```

## 2. 백업

플레이를 잠시 멈춥니다. 새 폴더를 만든 뒤 화면·서버 소스와 SQL을 보관합니다.

```sh
mkdir "<BACKUP>"
```

```sh
cp -R "<SPACE>/client" "<SPACE>/server" "<SPACE>/drizzle" "<BACKUP>/"
```

스페이스 도구로 진행 중인 부탁과 저장된 그림을 포함한 DB 전체를 백업합니다. DB 파일 경로를 아는 설치에서는 SQLite 온라인 백업도 사용할 수 있습니다. 백업을 읽을 수 있는지 확인하고 `drawingRounds` 응답을 JSON으로 백업 폴더에 저장합니다. 백업이나 확인에 실패하면 업데이트를 멈춥니다.

## 3. 새 판 받기

```sh
git -C "<REPO>" pull --ff-only
```

```sh
git -C "<REPO>" log -1 --format=%H
```

이력이 달라 `pull`이 실패하면 받은 폴더를 지우거나 강제로 맞추지 말고 그대로 둡니다. 아직 없는 새 폴더(예: `$HOME/workspace/muse-drawing-game-new`)에 [INSTALL.md 1번](INSTALL.md#1-저장소-받기)과 같은 방법으로 새로 받아 이후 단계의 `<REPO>`로 씁니다. 1번의 설치 판 대조는 예전 폴더로 합니다.

SQL을 대조합니다. 틀의 `0001`은 보관하고 이미 적용한 SQL은 그대로 둡니다. 같은 SQL의 내용이 다르거나 번호가 겹치면 멈춥니다. 새 번호의 SQL만 스페이스 파일 도구로 추가합니다.

```sh
diff -rq "<REPO>/drizzle" "<SPACE>/drizzle"
```

새 판에서 빠진 소스 파일을 찾기 위해 새 판을 받은 뒤 1번의 화면·서버 `diff -rq` 두 명령을 다시 실행합니다. 이때 `differ`는 새 판의 변경이라 정상입니다. 알려진 틀 파일(`main.tsx`, `api.ts`, `spaceTarget.ts`, `theme.css`, `install-language.ts`) 외에 `Only in <SPACE>`로 나오는 파일이 있으면 복사하기 전에 사용자에게 경로와 처리 방법을 확인합니다.

## 4. 복사와 게시

```sh
cp -R "<REPO>/client/src/." "<SPACE>/client/src/"
```

```sh
cp -R "<REPO>/server/src/." "<SPACE>/server/src/"
```

같은 스페이스에서 빌드하고 새 마이그레이션만 적용합니다. 제목이 옛 이름이면 **뮤즈와 스케치 퀴즈**로 바꾸고, 영어·일본어로 설치한 스페이스의 제목은 그대로 둡니다. [설치와 기록을 확인](CHECKS.md)한 뒤 게시하고 새 커밋을 남깁니다.

## 되돌리기

실패하면 게시를 멈추고 실패 단계, 오류, 백업 위치와 커밋을 알립니다. 되돌리기로 했다면 백업 소스를 복사합니다.

```sh
cp -R "<BACKUP>/client/src/." "<SPACE>/client/src/"
```

```sh
cp -R "<BACKUP>/server/src/." "<SPACE>/server/src/"
```

새 판에서 추가된 소스 파일이 있으면 경로를 확인하고 별도로 보관한 뒤 이전 판을 빌드합니다. 새 SQL을 적용했다면 DB를 복원하기 전에 별도 복구본에서 이전 코드와 백업 DB가 함께 동작하는지 확인합니다.

## 이어서 설치

`1b230b8` 판에서 `0002` SQL을 추가한 뒤 `panel.ts`의 `TS2488`로 빌드가 멈췄다면 그 스페이스를 그대로 사용하고 받은 저장소도 지우지 않습니다. 기존 백업을 보관하고 현재 소스와 SQL은 2번의 새 폴더에 복사합니다. DB가 이미 만들어졌다면 전체를 백업하고 읽을 수 있는지 확인합니다.

3번에서 새 판을 받습니다. 이력이 달라 `pull`이 실패하면 3번의 안내대로 새 폴더에 받습니다. 새 판을 받은 뒤 `0002`를 대조합니다. 파일이 없거나 내용이 다르면 멈춥니다. 4번에서 소스를 복사하고 빌드합니다. `0002`가 이미 적용되어 있으면 기존 적용 기록을 사용합니다.
