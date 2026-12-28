# 新しいスペースにインストール

公開リポジトリからゲームのファイルを取得し、**ミューズとスケッチクイズ**という名前の新しい TypeScript スペースにインストールします。既存のミューズルームのファイルと DB はそのまま残します。確認画面が出たら、内容をユーザーに見せて返事を待ちます。ユーザーには日本語で答えます。

以前 `1b230b8` 版のインストール中にビルドで止まったスペースがある場合は、[インストールの再開](UPDATE.md#이어서-설치)を見ます。ほかの理由で止まったスペースがある場合は、新しく作る前にユーザーに知らせます。

## 1. リポジトリを取得

```sh
git clone -q --depth 1 "https://github.com/GENGA9/muse-drawing-game.git" "$HOME/workspace/muse-drawing-game"
```

`<REPO>` は取得したフォルダーです。インストール記録に残すコミットを確認します。

```sh
git -C "<REPO>" log -1 --format=%H
```

## 2. 新しいスペースを作ってファイルをコピー

スペースのツールで新しいスペースを作り、そのフォルダーを `<SPACE>` として使います。空いているスラッグを選び、`space.json` で今作ったスペースかどうかを確認します。TypeScript のひな形に `client/src`、`server/src`、`drizzle` があり、最初の SQL の番号が `0001` で、`0002` がなければコピーします。

```sh
cp -R "<REPO>/client/src/." "<SPACE>/client/src/"
```

次のファイルで、ゲームの言語を日本語にします。

```sh
cp "<REPO>/languages/ja.ts" "<SPACE>/client/src/install-language.ts"
```

```sh
cp -R "<REPO>/server/src/." "<SPACE>/server/src/"
```

```sh
cp "<REPO>/drizzle/0002_muse_drawing_game.sql" "<SPACE>/drizzle/"
```

## 3. ビルドと公開

スペースのツールでビルドし、マイグレーションを適用します。[インストールの確認](CHECKS.md)が終わったら公開し、URL とインストールしたコミットを知らせます。失敗した手順と確認できなかった項目も知らせます。ビルドに失敗したら、コードを直したりファイルを消したりせず、エラーの内容をユーザーに知らせます。
