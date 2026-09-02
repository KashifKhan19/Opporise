// Shared between Router.jsx (the real client app) and entry-server.jsx (SSR
// prerendering) so both trees have an identical <Suspense fallback> — even
// though the server's Suspense boundary never actually suspends (everything
// is resolved up front there), the tree *shapes* must match exactly or React
// throws a hydration mismatch when the client takes over.
export function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
    </div>
  );
}
