# Install in a new Space

Get the game files from the public repository and install them in a new TypeScript Space titled **Sketch Quiz with Muse**. Leave the files and database of any existing Muse Room as they are. If a confirmation prompt appears, show the user what it says and wait for their answer. Reply to the user in English.

If a Space stopped at the build step while installing version `1b230b8`, see [Resuming an installation](UPDATE.md#이어서-설치). If a Space stopped for any other reason, tell the user before creating a new one.

## 1. Get the repository

```sh
git clone -q --depth 1 "https://github.com/GENGA9/muse-drawing-game.git" "$HOME/workspace/muse-drawing-game"
```

`<REPO>` is the folder you just cloned. Check the commit to include in the installation record.

```sh
git -C "<REPO>" log -1 --format=%H
```

## 2. Create a new Space and copy the files

Create a new Space with the Space tools and use its folder as `<SPACE>`. Pick an unused slug and check `space.json` to make sure it is the Space you just created. Copy the files if the TypeScript template has `client/src`, `server/src` and `drizzle`, its first SQL file is numbered `0001`, and there is no `0002`.

```sh
cp -R "<REPO>/client/src/." "<SPACE>/client/src/"
```

This file sets the game's language to English.

```sh
cp "<REPO>/languages/en.ts" "<SPACE>/client/src/install-language.ts"
```

```sh
cp -R "<REPO>/server/src/." "<SPACE>/server/src/"
```

```sh
cp "<REPO>/drizzle/0002_muse_drawing_game.sql" "<SPACE>/drizzle/"
```

## 3. Build and publish

Build with the Space tools and apply the migration. After the [installation checks](CHECKS.md), publish the Space and tell the user its URL and the installed commit. Also report any step that failed and anything you couldn't check. If the build fails, don't edit the code or delete files. Tell the user what the error says.
