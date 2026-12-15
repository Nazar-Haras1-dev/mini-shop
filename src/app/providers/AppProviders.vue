<script setup lang="ts">
import { computed } from 'vue'
import { NConfigProvider, darkTheme, dateUkUA, ukUA, type GlobalThemeOverrides } from 'naive-ui'
import { useThemeStore } from '@/shared/lib'

const themeStore = useThemeStore()

const theme = computed(() => (themeStore.isDark ? darkTheme : null))

const overrides: GlobalThemeOverrides = {
  common: {
    primaryColor: '#4f46e5',
    primaryColorHover: '#6366f1',
    primaryColorPressed: '#4338ca',
    primaryColorSuppl: '#4f46e5',
    borderRadius: '8px',
  },
}
</script>

<template>
  <NConfigProvider
    :theme="theme"
    :theme-overrides="overrides"
    :locale="ukUA"
    :date-locale="dateUkUA"
    abstract
    preflight-style-disabled
  >
    <slot />
  </NConfigProvider>
</template>
