import { defineConfig } from 'vitest/config';

// Behaviour tests in jsdom with react-native-web (roles, states, presses). Styles are NativeWind's business and are
// checked in the app; here the JSX goes through plain React.
export default defineConfig({
  resolve: {
    alias: [{ find: /^react-native$/, replacement: 'react-native-web' }],
  },
  oxc: {
    jsx: { runtime: 'automatic', importSource: 'react' },
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
    setupFiles: ['src/test/setup.ts'],
  },
});
