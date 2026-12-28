# 새 스페이스에 설치

공개 저장소에서 게임 파일을 받아 **뮤즈와 스케치 퀴즈**라는 새 TypeScript 스페이스에 설치합니다. 기존 뮤즈 룸의 파일과 DB는 그대로 둡니다. 확인 창이 뜨면 내용을 사용자에게 보여 주고 답을 기다립니다. 사용자에게는 한국어로 답합니다.

전에 `1b230b8` 판을 설치하다가 빌드에서 멈춘 스페이스가 있으면 [이어서 설치](UPDATE.md#이어서-설치)를 봅니다. 다른 이유로 멈춘 스페이스가 있으면 새로 만들기 전에 사용자에게 알려 줍니다.

## 1. 저장소 받기

```sh
git clone -q --depth 1 "https://github.com/GENGA9/muse-drawing-game.git" "$HOME/workspace/muse-drawing-game"
```

`<REPO>`는 받은 폴더입니다. 설치 기록에 남길 커밋을 확인합니다.

```sh
git -C "<REPO>" log -1 --format=%H
```

## 2. 새 스페이스 만들고 파일 복사

스페이스 도구로 새 스페이스를 만들고 그 폴더를 `<SPACE>`로 씁니다. 빈 슬러그를 고르고 `space.json`에서 방금 만든 스페이스인지 확인합니다. TypeScript 틀에 `client/src`, `server/src`, `drizzle`이 있고 첫 SQL 번호가 `0001`이며 `0002`가 없으면 복사합니다.

```sh
cp -R "<REPO>/client/src/." "<SPACE>/client/src/"
```

```sh
cp -R "<REPO>/server/src/." "<SPACE>/server/src/"
```

```sh
cp "<REPO>/drizzle/0002_muse_drawing_game.sql" "<SPACE>/drizzle/"
```

## 3. 빌드와 게시

스페이스 도구로 빌드하고 마이그레이션을 적용합니다. [설치 확인](CHECKS.md)을 마치면 게시하고 주소와 설치 커밋을 알려 줍니다. 실패한 단계와 확인하지 못한 항목도 알려 줍니다. 빌드가 실패하면 코드를 고치거나 파일을 지우지 말고 오류 내용을 사용자에게 알려 줍니다.
