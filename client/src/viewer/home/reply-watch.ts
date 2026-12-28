const REQUEST_LIMIT_MS = 20_000;

export async function withinRequestLimit<T>(request: Promise<T>): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("서버가 답하지 않습니다.")), REQUEST_LIMIT_MS);
  });
  try {
    return await Promise.race([request, limit]);
  } finally {
    clearTimeout(timer);
  }
}
