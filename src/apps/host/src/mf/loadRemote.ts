import {
  loadRemote,
  registerRemotes,
} from '@module-federation/enhanced/runtime';

/**
 * Dynamically load a federated module at runtime.
 * After loadRemote registers the container, we can import by `${name}/${exposed}`.
 */
export async function importRemoteModule<T = unknown>(
  name: string,
  entry: string,
  exposed: string,
): Promise<T> {
  try {
    console.log(
      `Loading remote module: ${name} from ${entry}, exposed: ${exposed}`,
    );

    // Register the remote with its entry point first
    registerRemotes([
      {
        name,
        entry,
      },
    ]);

    // Then load the remote
    await loadRemote(name);

    // Import the exposed module
    console.log(`Attempting to import: ${name}/${exposed}`);
    const mod = (await import(/* @vite-ignore */ `${name}/${exposed}`)) as T;
    console.log('Successfully loaded remote module:', mod);
    return mod;
  } catch (error) {
    console.error(`Failed to load remote module ${name}/${exposed}:`, error);
    throw error;
  }
}
