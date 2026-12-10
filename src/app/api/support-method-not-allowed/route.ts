export function POST(): Response {
  return new Response(null, {
    status: 405,
    headers: { Allow: "GET, HEAD" },
  });
}
