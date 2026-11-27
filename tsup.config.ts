import { defineConfig } from 'tsup';

// Like honey-badger-react: one file per source file (bundle: false), esm + cjs + .d.ts. The JSX is compiled against
// NativeWind's runtime, so `className` works in the consumer app without transforming node_modules.
export default defineConfig({
  entry: ['src/**/*.ts', 'src/**/*.tsx', '!src/**/*.test.ts', '!src/**/*.test.tsx', '!src/test/**'],
  format: ['esm', 'cjs'],
  dts: true,
  bundle: false,
  clean: true,
  esbuildOptions(options) {
    options.jsx = 'automatic';
    options.jsxImportSource = 'nativewind';
  },
});
