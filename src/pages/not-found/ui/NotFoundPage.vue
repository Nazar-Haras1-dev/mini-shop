<script setup lang="ts">
import { NButton, NResult } from 'naive-ui'
</script>

<template>
  <NResult status="404" title="Сторінку не знайдено" description="Можливо, посилання застаріло або містить помилку.">
    <template #footer>
      <RouterLink to="/"><NButton type="primary">На головну</NButton></RouterLink>
    </template>
  </NResult>
</template>
