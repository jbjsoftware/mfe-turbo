import { Suspense } from 'react';
import { Outlet, createFileRoute, Link } from '@tanstack/react-router';

export const Route = createFileRoute('/_pathlesslayout')({
  component: Layout,
});

function Layout() {
  return (
    <div>
      <header className="flex flex-col gap-3 p-2">
        <h1>
          <Link to="/">Dashboard Layout</Link>
        </h1>

        <Link to="/foo">Foo</Link>

        <Link to="/bar">Bar</Link>
      </header>

      <div className="flex flex-col h-full">
        <Suspense fallback={<div>Loading...</div>}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
}

export default Layout;
