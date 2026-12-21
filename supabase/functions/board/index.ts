import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";
import { Hono } from "hono";

export default {
  fetch: withSupabase({ auth: ["user"] }, async (req, ctx) => {
    const { pathname, searchParams } = new URL(req.url);
    const method = req.method;

    const { name } = await req.json();

    return Response.json({
      message: `Hello ${name}!`,
    });
  }),
};
