import { createElement } from "../../desktop/dom";
import type { ExpressionName } from "../../expressions";
import type { PictureRect } from "../clip-manifest";

interface PortraitLookup { portrait(name: string): string | undefined }

export interface BustPicture {
  src: string;
  crop: PictureRect;
  width: number;
  height: number;
}

export type BustSource = (expression: ExpressionName) => Promise<BustPicture | null>;

const MUSE_SIZE = { width: 1047, height: 1600 };

const MUSE_CROP: PictureRect = { x: 0.2, y: 0.015, w: 0.63, h: 0.41 };

export function museBust(art: PortraitLookup | undefined): BustSource {
  return async (expression) => {
    const src = art?.portrait(`muse-maid-${expression}`) ?? art?.portrait("muse-maid-normal");
    return src ? { src, crop: MUSE_CROP, ...MUSE_SIZE } : null;
  };
}

export class Bust {
  readonly element = createElement("div", { className: "drawing-bust" });
  private readonly image = createElement("img", { alt: "", draggable: false });
  private turn = 0;
  private shown: ExpressionName | null = null;

  constructor(private readonly source: () => BustSource) {
    this.element.append(this.image);
    this.element.hidden = true;
  }

  get expression(): ExpressionName | null {
    return this.shown;
  }

  async show(expression: ExpressionName): Promise<void> {
    const turn = ++this.turn;
    this.shown = expression;
    const picture = await this.source()(expression).catch(() => null);
    if (turn !== this.turn) return;
    this.element.dataset["expression"] = expression;
    this.element.hidden = picture === null;
    if (!picture) return;
    const { src, crop, width, height } = picture;
    if (this.image.src !== src) this.image.src = src;
    this.element.style.aspectRatio = `${(crop.w * width) / (crop.h * height)}`;
    Object.assign(this.image.style, {
      width: `${100 / crop.w}%`,
      height: `${100 / crop.h}%`,
      left: `${(-crop.x / crop.w) * 100}%`,
      top: `${(-crop.y / crop.h) * 100}%`,
    });
  }
}
