import { existsSync, readdirSync } from 'node:fs'
import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig } from 'eslint/config'

/**
 * Правила Feature-Sliced Design:
 *  1. модуль імпортує лише з нижчих шарів;
 *  2. слайси одного шару не імпортують один одного;
 *  3. зовнішній код імпортує слайс лише через його public API (index.ts).
 */
const LAYERS = ['app', 'pages', 'widgets', 'features', 'entities', 'shared']
const SLICED_LAYERS = ['pages', 'widgets', 'features', 'entities']

const slicesOf = (layer) => {
  const dir = `src/${layer}`
  if (!existsSync(dir)) return []
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
}

const layerGroup = (layer) => [`@/${layer}`, `@/${layer}/**`]

const fsdConfigs = []

for (const layer of LAYERS) {
  const idx = LAYERS.indexOf(layer)
  const higherLayers = LAYERS.slice(0, idx)
  const lowerLayers = LAYERS.slice(idx + 1)

  const baseGroups = [
    {
      group: higherLayers.flatMap(layerGroup),
      message: 'FSD: імпорт «вгору» заборонено — імпортуйте лише з нижчих шарів.',
    },
    {
      group: [...lowerLayers.filter((l) => l !== 'shared').map((l) => `@/${l}/*/*`), '@/shared/*/*'],
      message: 'FSD: імпортуйте слайс/сегмент лише через публічний API (index.ts).',
    },
  ].filter((p) => p.group.length > 0)

  if (SLICED_LAYERS.includes(layer)) {
    for (const slice of slicesOf(layer)) {
      const others = slicesOf(layer).filter((s) => s !== slice)
      fsdConfigs.push({
        files: [`src/${layer}/${slice}/**/*.{ts,vue}`],
        rules: {
          'no-restricted-imports': [
            'error',
            {
              patterns: [
                ...baseGroups,
                ...(others.length
                  ? [
                      {
                        group: others.flatMap((s) => [`@/${layer}/${s}`, `@/${layer}/${s}/**`]),
                        message: 'FSD: слайси одного шару не імпортують один одного напряму.',
                      },
                    ]
                  : []),
              ],
            },
          ],
        },
      })
    }
  } else {
    fsdConfigs.push({
      files: [`src/${layer}/**/*.{ts,vue}`],
      rules: { 'no-restricted-imports': ['error', { patterns: baseGroups }] },
    })
  }
}

export default defineConfig([
  { ignores: ['dist', 'node_modules', 'coverage'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    files: ['**/*.vue'],
    languageOptions: { parserOptions: { parser: tseslint.parser } },
  },
  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      // Options API заборонено — лише <script setup lang="ts">
      'vue/component-api-style': ['error', ['script-setup']],
      'vue/block-lang': ['error', { script: { lang: 'ts' } }],
      'vue/define-props-declaration': ['error', 'type-based'],
      'vue/define-emits-declaration': ['error', 'type-based'],
      'vue/multi-word-component-names': 'off',
      'vue/require-default-prop': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/html-self-closing': 'off',
      'vue/html-indent': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/first-attribute-linebreak': 'off',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  ...fsdConfigs,
])
