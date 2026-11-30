// Deno edge stub — advance expired offers via domain transitions (service role).
Deno.serve(async (_req) => {
  return new Response(JSON.stringify({ ok: true, advanced: 0 }), {
    headers: { 'Content-Type': 'application/json' },
  });
});
