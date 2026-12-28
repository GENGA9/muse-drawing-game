export const MAX_DATA_BASE64 = 800_000;

const BASE64 = /^[A-Za-z0-9+/]+={0,2}$/;

const IMAGE_SIGNATURES: Readonly<Record<string, string>> = {
  "image/jpeg": "\xff\xd8\xff",
  "image/png": "\x89PNG\r\n\x1a\n",
};

const LOOK_FAILURES = ["missing", "damaged", "unavailable", "timeout", "schema", "failed"] as const;

type LookFailure = (typeof LOOK_FAILURES)[number];

export interface InferencePort {
  complete(
    prompt: string,
    options: {
      schema: unknown;
      images?: { dataBase64: string; mimeType: string; filename: string; caption: string }[];
      timeout_secs: number;
    },
  ): Promise<unknown>;
}

export function byteLength(base64: string): number {
  if (base64.length % 4 !== 0 || !BASE64.test(base64)) throw new Error("첨부 내용이 깨졌습니다. 다시 올려 주세요.");
  return (base64.length / 4) * 3 - (base64.endsWith("==") ? 2 : base64.endsWith("=") ? 1 : 0);
}

export function assertImage(base64: string, mime: string): void {
  const signature = IMAGE_SIGNATURES[mime];
  if (!signature || !atob(base64.slice(0, 16)).startsWith(signature)) {
    throw new Error("그림은 JPEG나 PNG만 받을 수 있습니다.");
  }
}

export function lookFailureOf(error: unknown): LookFailure {
  if (!(error instanceof Error)) return "failed";
  const marked = (error as { isInferenceSchemaError?: unknown }).isInferenceSchemaError === true;
  if (marked || [error.name, error.constructor.name].includes("InferenceSchemaError")) return "schema";
  return /timeout|timed out|deadline/i.test(error.message) ? "timeout" : "failed";
}
