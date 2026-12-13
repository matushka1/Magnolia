import { createFileRoute, redirect } from "@tanstack/react-router";

// Corner sofas were merged into the sofas category; keep old links working.
export const Route = createFileRoute("/$locale/corner-sofas")({
  beforeLoad: ({ params }) => {
    throw redirect({ to: "/$locale/sofas", params: { locale: params.locale }, statusCode: 301 });
  },
});
