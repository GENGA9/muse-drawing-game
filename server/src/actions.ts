import type { ActionsModule } from "@hatch/space-sdk";
import { drawingActions } from "./drawing-actions";

export const Actions = { ...drawingActions } satisfies ActionsModule;
