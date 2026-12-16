<script setup lang="ts">
import { NSelect } from 'naive-ui'
import { SORT_OPTIONS, type SortKey } from '../model/sort'

const model = defineModel<SortKey>({ default: 'default' })
</script>

<template>
  <NSelect
    v-model:value="model"
    :options="SORT_OPTIONS"
    aria-label="Сортування"
    :consistent-menu-width="false"
  />
</template>
