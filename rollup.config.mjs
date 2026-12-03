import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';
import { dts } from "rollup-plugin-dts";

const plugins = () =>
  [
    typescript(),
    nodeResolve({
      preferBuiltins: false,
      mainFields: ['module', 'browser', 'main'],
    }),
    commonjs({
      include: /node_modules/,
      requireReturnsDefault: true,
    }),
    terser(),
  ].filter(Boolean);

export default [
  // UMD: script tags, CDNs and require(). require() gives an object with the
  // named exports, and the JSONPad class as `default`
  {
    input: 'src/index.ts',
    output: {
      file: 'build/jsonpad-sdk.js',
      format: 'umd',
      name: 'JSONPad',
    },
    plugins: plugins(),
  },
  // ES module: import in Node and bundlers, so that a default import is the
  // JSONPad class (a UMD bundle can't give Node's ESM loader one)
  {
    input: 'src/index.ts',
    output: {
      file: 'build/jsonpad-sdk.mjs',
      format: 'es',
    },
    plugins: plugins(),
  },
  {
    input: './build/index.d.ts',
    output: [{
      file: 'build/jsonpad-sdk.d.ts',
      format: 'es',
    }],
    plugins: [dts()],
  },
];
