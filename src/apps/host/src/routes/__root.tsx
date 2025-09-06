import { Outlet, createRootRoute } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Suspense } from 'react';

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: () => <div>Page Not Found</div>,
});

function RootComponent() {
  return (
    <>
      <div className="flex flex-row h-screen w-full">
        <main className="flex flex-col flex-1">
          <Suspense fallback={null}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
