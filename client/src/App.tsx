import { useEffect, useRef } from "react";
import { api } from "./api";
import { drawingArt } from "./drawing-art";
import { INSTALLED_LANGUAGE } from "./install-language";
import { portraits } from "./portraits";
import { museBust } from "./viewer/home/drawing/bust";
import type { RoomDrawing } from "./viewer/home/drawing/contract";
import { ENGLISH } from "./viewer/home/drawing/language-en";
import { JAPANESE } from "./viewer/home/drawing/language-ja";
import { KOREAN } from "./viewer/home/drawing/language-pack";
import { DrawingPanel, type LanguageChoice } from "./viewer/home/drawing/panel";
import { LANGUAGES, type Language } from "./viewer/home/drawing/word-hints";
import { withinRequestLimit } from "./viewer/home/reply-watch";
import { createSpaceDrawing, type SpaceDrawingActions } from "./viewer/home/space-drawing";
import "./drawing-space.css";

const bust = museBust({ portrait: (name) => portraits[name] });
const maxDrawingRequestChars = 880_000;

async function sendDrawing<Request, Response>(send: (args: Request) => Promise<Response>, args: Request): Promise<Response> {
  if (JSON.stringify(args).length > maxDrawingRequestChars) throw new Error("그림 요청이 너무 커서 보낼 수 없어요.");
  return send(args);
}

function drawingPort(): RoomDrawing {
  const port = createSpaceDrawing(api as unknown as SpaceDrawingActions);
  return {
    ...port,
    askGuess: (args) => sendDrawing(port.askGuess, args),
    finish: (args) => sendDrawing(port.finish, args),
  };
}

interface LanguageActions {
  drawingLanguage(args: Record<string, never>): Promise<{ language: Language | null }>;
  drawingChooseLanguage(args: { language: Language }): Promise<{ language: Language }>;
}

const packs = [KOREAN, ENGLISH, JAPANESE];
const packOf = (language: Language) => packs.find((pack) => pack.language === language) ?? KOREAN;

function installedLanguage(): Language {
  const installed: string = INSTALLED_LANGUAGE;
  return LANGUAGES.find((language) => language === installed) ?? "ko";
}

function languageChoice(): Pick<LanguageChoice, "read" | "save"> {
  const actions = api as unknown as LanguageActions;
  return {
    read: async () => (await withinRequestLimit(actions.drawingLanguage({}))).language,
    save: async (language) => void (await withinRequestLimit(actions.drawingChooseLanguage({ language }))),
  };
}

export function App() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mount = root.current;
    if (!mount) return;
    const panel = new DrawingPanel({
      port: drawingPort(),
      bust: () => bust,
      scenes: () => drawingArt,
      speaker: (language) => packOf(language).texts.museName,
      languages: {
        ...languageChoice(),
        packs,
        installed: installedLanguage(),
        onShow: ({ language, texts }) => {
          document.documentElement.lang = language;
          mount.ariaLabel = texts.title;
        },
      },
      usage: () => null,
      isPhone: () => window.matchMedia("(max-width: 639px)").matches,
      onExit: () => {
        panel.close();
        panel.open();
      },
    });
    mount.append(panel.element);
    panel.open();
    return () => {
      panel.dispose();
      panel.element.remove();
    };
  }, []);

  return <main id="muse-drawing-game" className="window" data-window="drawing" data-fill="" ref={root} aria-label="뮤즈와 스케치 퀴즈" />;
}
