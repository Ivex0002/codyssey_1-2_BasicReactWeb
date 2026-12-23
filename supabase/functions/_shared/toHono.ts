import type { Context, MiddlewareHandler, Next } from "hono";
import { bufferRequest, pipeline, seedContext } from "@supabase/middleware";
import type {
  AnyEntry,
  Contributions,
  ValidateEntries,
} from "@supabase/middleware";
import { defineMiddleware } from "hono/handler";

// https://supabase.com/docs/reference/server/frameworks 에서 hono와 supabase 연결시에 직접 브릿지를 복사해 프로젝트 내부에서 사용하기를 권장하고 있음
// 브릿지 코드 주소 : https://github.com/supabase/server/blob/main/examples/frameworks/hono/supabase-middleware.ts
/**
 * Supabase Middleware 엔트리의 타입 검증 결과를
 * Hono MiddlewareHandler 타입으로 연결한다.
 */
type Bridge<Entries extends readonly AnyEntry[]> = [
  ValidateEntries<Entries>,
] extends [true] ? MiddlewareHandler<{ Variables: Contributions<Entries> }>
  : ValidateEntries<Entries>;

/** Hono Context와 Next를 pipeline 내부로 전달하기 위한 식별자 */
const HANDOFF = Symbol("toHono.handoff");

interface Handoff {
  c: Context;
  next: Next;
}

/**
 * Supabase Middleware pipeline을 Hono middleware로 변환한다.
 */
export function toHono<const Entries extends readonly AnyEntry[]>(
  entries: Entries,
): Bridge<Entries> {
  const run = pipeline(entries as readonly AnyEntry[], async (_req, ctx) => {
    const { c, next } = (ctx as Record<symbol, Handoff>)[HANDOFF];

    for (const [key, value] of Object.entries(ctx)) {
      c.set(key as never, value as never);
    }

    await next();

    return c.res;
  });

  return defineMiddleware(async (c, next) => {
    // Request body를 캐싱하여 pipeline과 Hono가 동일한 body를 읽도록 한다.
    if (c.req.raw.body) {
      c.req.raw = bufferRequest(c.req.raw);
    }

    const res = await run(c.req.raw, {
      ...seedContext(c.env),
      [HANDOFF]: { c, next } satisfies Handoff,
    });

    if (res !== c.res) {
      // Hono의 res setter가 이전 응답 헤더를 복사하는 것을 방지한다.
      c.res = undefined as never;
      c.res = res;
    }
  }) as never;
}
