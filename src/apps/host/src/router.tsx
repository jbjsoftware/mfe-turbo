import {
  createRootRoute,
  createRoute,
  createRouter,
  Route,
  type AnyRouter,
} from '@tanstack/react-router';
import { importRemoteModule } from './mf/loadRemote';

type RemoteManifest = {
  name: string;
  entry: string;
  manifest: string;
};

async function fetchJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed: ${url}`);
  return res.json() as Promise<T>;
}

async function buildRouteTree() {
  const root = createRootRoute();

  const home = createRoute({
    getParentRoute: () => root,
    path: '/',
    component: () => (
      <div style={{ padding: 16 }}>
        <h1>Host Home</h1>
        <p>Loaded host home route.</p>
      </div>
    ),
  });
  root.addChildren([home]);

  // Load the list of remotes from a local manifest file.
  // Served alongside the app (see apps/host/src/mf/manifest.json)
  const { remotes } = await fetchJSON<{ remotes: RemoteManifest[] }>(
    '/manifest.json',
  );

  for (const r of remotes) {
    // Use the remote name as the base path
    const basePath = '/' + r.name;

    // We'll try to load the remote routes - if they don't exist, we'll skip
    try {
      const prefix = createRoute({
        getParentRoute: () => root,
        path: basePath,
        component: () => (
          <div style={{ padding: 16 }}>
            <h2>{r.name}</h2>
            <div id="remote-slot" />
          </div>
        ),
      });
      root.addChildren([prefix]);

      // Import remote's routes
      const remote = await importRemoteModule<{
        remoteRoutes: { children?: Record<string, Route> }; // TanStack Router route tree
      }>(r.name, r.entry, 'routes');

      // Get the remote route tree and extract its children
      const remoteRouteTree = remote.remoteRoutes;

      // If the remote route tree has children, add them to our prefix route
      if (remoteRouteTree && remoteRouteTree.children) {
        // Extract child routes from the remote route tree
        const childRoutes = Object.values(remoteRouteTree.children);
        prefix.addChildren(childRoutes as Route[]);
      }
    } catch (error) {
      console.warn(`Failed to load remote routes for ${r.name}:`, error);
      // Continue to next remote
    }
  }

  return root;
}

export async function makeRouter() {
  const routeTree = await buildRouteTree();
  return createRouter({ routeTree });
}

declare module '@tanstack/react-router' {
  interface Register {
    router: AnyRouter;
  }
}
