<script setup lang="ts">
import { computed } from 'vue'
import type { Game } from '../../navigation'
import type { ShowcaseContent } from './types'
import ShowcasePill from './ShowcasePill.vue'
import { stores } from '../../storeIcons'

// CTA pill plus outline store pills. Shared by the hero row and the footer band.
const props = defineProps<{ game: Game; content: ShowcaseContent }>()
const storeLinks = computed(() =>
  stores.flatMap((store) => {
    const href = props.game.downloads?.[store.key]
    return href ? [{ ...store, href }] : []
  }),
)
</script>

<template>
  <div v-if="content.cta || storeLinks.length" class="sc-hero-actions">
    <ShowcasePill v-if="content.cta" tone="peach" :label="content.cta.label" :href="content.cta.href" />
    <ShowcasePill v-for="store in storeLinks" :key="store.key" class="sc-pill-outline" tone="ghost" :label="store.label" :href="store.href">
      <svg class="sc-pill-store" :viewBox="store.viewBox" aria-hidden="true"><path fill="currentColor" :d="store.path" /></svg>
      {{ store.label }}
      <svg class="sc-pill-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2" /></svg>
    </ShowcasePill>
  </div>
</template>
