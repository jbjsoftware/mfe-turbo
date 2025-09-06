// inside remoteRoutes.ts
import { routeTree } from './routeTree.gen';

// Export the route tree itself for the host to consume
export const remoteRoutes = routeTree;

// Also provide a default export for Module Federation
export default { remoteRoutes };
