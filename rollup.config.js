import vue from 'rollup-plugin-vue'
import commonjs from '@rollup/plugin-commonjs'
import resolve from '@rollup/plugin-node-resolve'
import babel from '@rollup/plugin-babel'
import replace from '@rollup/plugin-replace'
import css from 'rollup-plugin-css-only'
import { minify } from 'terser'

const basePlugins = [
  resolve({ browser: true, extensions: ['.js', '.vue', '.css'] }),
  commonjs(),
  vue({
    css: false,
    compileTemplate: true,
    style: {
      preprocessOptions: {
        scss: {
          // 可以在这里添加 SCSS 全局配置，比如 additionalData
        },
      },
    },
  }), // vue2 + vue-template-compiler
  css({ output: 'bi-report-v2.css' }),
  babel({ babelHelpers: 'bundled', extensions: ['.js', '.vue'] }),
  replace({ 'process.env.NODE_ENV': JSON.stringify('production'), preventAssignment: true }),
]

const minifyPlugin = {
  name: 'minify',
  async renderChunk(code) {
    const result = await minify(code)
    return { code: result.code, map: null }
  },
}

// 库（供 Vue2 项目用；external vue/element-ui）
const lib = {
  input: 'src/index.js',
  external: ['vue', 'element-ui'],
  output: [
    { file: 'dist/bi-report-v2.cjs.js', format: 'cjs', exports: 'named' },
    { file: 'dist/bi-report-v2.esm.js', format: 'es' },
    {
      file: 'dist/bi-report-v2.js',
      format: 'umd',
      name: 'BiReportV2',
      globals: { vue: 'Vue' },
    },
  ],
  plugins: [...basePlugins, minifyPlugin],
}

// Web Component（给 Vue3 预览；内置 vue2 运行时）
const wc = {
  input: 'src/entry-wc.js',
  external: [],
  output: [{ file: 'dist/bi-report-v2-wc.js', format: 'iife', name: 'BiReportV2WC' }],
  plugins: [...basePlugins, minifyPlugin],
}

export default [lib, wc]
