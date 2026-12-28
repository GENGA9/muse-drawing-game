import { defineAction, z, type ActionsModule } from "@hatch/space-sdk";
import { eq } from "drizzle-orm";
import { addDrawingLanguages, drawingActions } from "./drawing-actions";
import { english } from "./drawing-language-en";
import { japanese } from "./drawing-language-ja";
import { LANGUAGES } from "./drawing-words";
import * as schema from "./schema";

addDrawingLanguages(english, japanese);

const CHOICE = "language";
const choiceSchema = z.object({ language: z.enum(LANGUAGES) });

export const Actions = {
  ...drawingActions,

  drawingLanguage: defineAction({
    description: "뮤즈와 스케치 퀴즈 화면: 게임 안에서 고른 언어를 읽습니다. 아직 고르지 않았으면 null입니다.",
    request: z.object({}),
    response: z.object({ language: z.enum(LANGUAGES).nullable() }),
    async handler(ctx) {
      const [row]: { words: string | null }[] = await ctx
        .db<typeof schema>()
        .select({ words: schema.drawingTasks.words })
        .from(schema.drawingTasks)
        .where(eq(schema.drawingTasks.id, CHOICE))
        .limit(1);
      const chosen = choiceSchema.safeParse(row?.words ? JSON.parse(row.words) : null);
      return { language: chosen.success ? chosen.data.language : null };
    },
  }),

  drawingChooseLanguage: defineAction({
    description: "뮤즈와 스케치 퀴즈 화면: 게임 안에서 고른 언어를 저장합니다. 새로고침하거나 다른 기기에서 열어도 이 언어로 보입니다.",
    request: choiceSchema,
    response: choiceSchema,
    async handler(ctx, { language }) {
      const words = JSON.stringify({ language });
      const askedAt = Date.now();
      await ctx
        .db<typeof schema>()
        .insert(schema.drawingTasks)
        .values({ id: CHOICE, kind: "guess", roundId: "settings", sequence: 1, route: "agent", status: "closed", attempt: 1, strikes: 0, words, askedAt })
        .onConflictDoUpdate({ target: schema.drawingTasks.id, set: { words, askedAt } });
      return { language };
    },
  }),
} satisfies ActionsModule;
