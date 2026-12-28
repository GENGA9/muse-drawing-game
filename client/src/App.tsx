import { useEffect, useRef } from "react";
import { api } from "./api";
import { drawingArt } from "./drawing-art";
import { portraits } from "./portraits";
import { museBust } from "./viewer/home/drawing/bust";
import { DrawingPanel } from "./viewer/home/drawing/panel";
import type { RoomDrawing } from "./viewer/home/drawing/contract";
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

export function App() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mount = root.current;
    if (!mount) return;
    const panel = new DrawingPanel({
      port: drawingPort(),
      bust: () => bust,
      scenes: () => drawingArt,
      speaker: () => "뮤즈",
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
