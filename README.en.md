[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)

# Sketch Quiz with Muse

Take turns with Muse to draw and guess in this game for Meta Muse Spaces. It’s an unofficial fan game, playable in English, Korean and Japanese.

![Desktop title screen with Muse lying on a sofa](docs/images/en-title-desktop.webp)

<table>
  <tr>
    <td align="center" width="25%"><img src="docs/images/en-title-mobile.webp" width="180" alt="Mobile title screen with the language menu and the Start game button"><br>Title</td>
    <td align="center" width="25%"><img src="docs/images/en-draw-mobile.webp" width="180" alt="Mobile screen with a lighthouse drawn in colored pens for the prompt “lighthouse”"><br>Drawing</td>
    <td align="center" width="25%"><img src="docs/images/en-guess-mobile.webp" width="180" alt="Mobile screen showing a mushroom wearing a crown, where the guess “mushroom” is marked “Almost!”"><br>Guessing</td>
    <td align="center" width="25%"><img src="docs/images/en-result-mobile.webp" width="180" alt="Mobile results screen with ten drawings and “9 of 10 correct · Perfectly in tune”"><br>Results</td>
  </tr>
</table>

These are sample screens. The game screens and prompts are real; the drawings and Muse’s answers were prepared for the screenshots.

## How to play

- You and Muse take turns drawing, five times each, for ten turns in all.
- On your turn, pick one of two prompts and draw it within 60 seconds. Muse looks at your drawing and guesses.
- On Muse’s turn, type your guess within 60 seconds while the drawing takes shape. You can see the category, first letters and word lengths from the start, and one more letter appears when 15 seconds are left.
- Only the exact answer counts. If you get part of it, you’ll see “Almost!” and can keep guessing until time runs out.
- Depending on how many you get right, the game ends with “Perfectly in tune”, “A lovely match”, “Getting closer” or “Our silly studio”. If fewer than six turns got an answer, no ending is named.
- You can continue an unfinished game and look back at past drawings and your best score.

## Install

Copy this message and send it to Muse.

> Please read INSTALL.en.md in https://github.com/GENGA9/muse-drawing-game.git and install “Sketch Quiz with Muse” in a new Space. Send me the Space URL when you’re done.

[Installation guide](INSTALL.en.md)

## Change the language

Use the language menu at the top of the title screen. Your choice is saved in the Space, so it stays the same on your other devices. A game in progress continues in the language it started in.

## Update

If you’ve already installed the game, copy this message and send it to Muse.

> Please read UPDATE.md in https://github.com/GENGA9/muse-drawing-game.git and update my installed “Sketch Quiz with Muse”, keeping all drawings and records. If the pull fails in the old folder, leave that folder as it is, clone the repository into `$HOME/workspace/muse-drawing-game-new`, and follow the UPDATE.md there.

[Update guide (in Korean)](UPDATE.md)

## What has been checked

- New installations, updates, rollback and full ten-turn games were checked in a simulated Space and in a browser at desktop and phone sizes, in all three languages. Muse’s drawings and answers were prepared in advance.
- A full game with the real Muse in English or Japanese hasn’t been checked yet.
- One game calls on Muse 10–45 times, including automatic retries. Pressing “Ask again” adds more. These calls use up your Muse allowance.
- If Muse doesn’t answer in time, you can skip the turn, and it won’t count toward the score.

## Terms of use

- The client and server code, styles and SQL are under the [MIT License](LICENSE).
- The Muse artwork and videos, dialogue, prompts and the screenshots on this page may be used only to install and enjoy this game. Redistributing them separately or using them in other works is [not permitted](LICENSES.md).
