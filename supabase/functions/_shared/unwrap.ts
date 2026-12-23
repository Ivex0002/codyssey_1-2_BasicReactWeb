// 에러 핸들링 유틸 함수
// if (error) {return c.json({ message: error.message }, 500);} 와 같은 에러 핸들링 반복 기입 회피용
export async function unwrap<
  T extends {
    data: unknown;
    error: unknown | null;
  },
>(
  query: PromiseLike<T>,
): Promise<Omit<T, "error">> {
  const { error, ...response } = await query;

  if (error) {
    throw error;
  }

  return response;
}
