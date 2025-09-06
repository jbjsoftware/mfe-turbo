import { createRoot } from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';
import React from 'react';

import { makeRouter } from './router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

async function start() {
  const router = await makeRouter();
  const root = createRoot(document.getElementById('root')!);
  root.render(
    <React.StrictMode>
      <RouterProvider router={router} />
      <TanStackRouterDevtools router={router} />
    </React.StrictMode>,
  );
}

start();
// const rootEl = document.getElementById('root');
// if (rootEl) {
//   const root = ReactDOM.createRoot(rootEl);
//   root.render(
//     <React.StrictMode>
//       <App />
//     </React.StrictMode>,
//   );
// }
