// routes.ts
import { rootRoute, route, index, layout } from '@tanstack/virtual-file-routes';

export const routes = rootRoute('__root.tsx', [
  layout('_pathlesslayout.tsx', [
    index('index.tsx'),
    route('/bar', 'bar.tsx'),
    route('/foo', 'foo.tsx'),
  ]),
]);
