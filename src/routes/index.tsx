import { createFileRoute } from "@tanstack/react-router";

// The brandex site is a standalone HTML file (public/site.html); "/" serves it as-is.
export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const res = await fetch(new URL("/site.html", request.url));
        return new Response(await res.text(), {
          headers: { "content-type": "text/html; charset=utf-8" },
        });
      },
    },
  },
  head: () => ({ meta: [{ title: "brandex agência" }] }),
  component: () => null,
});
