import { createModuleFederationConfig } from '@module-federation/rsbuild-plugin';

export default createModuleFederationConfig({
  name: 'dashboard',
  exposes: {
    './routes': './src/remote-routes',
  },
  filename: 'remoteEntry.js',
  dts: {
    generateTypes: process.env.NODE_ENV === 'production', // off in dev
    consumeTypes: true, // fine to keep on
    // Or simply: dts: false, to fully disable in dev
  },
  shared: {
    react: { singleton: true, requiredVersion: 'catalog:' },
    'react-dom': { singleton: true, requiredVersion: 'catalog:' },
    '@tanstack/react-router': { singleton: true, requiredVersion: 'catalog:' },
    '@tanstack/virtual-file-routes': {
      singleton: true,
      requiredVersion: 'catalog:',
    },
  },
});
