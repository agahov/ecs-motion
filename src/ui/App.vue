<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { snapshot } from '@/engine/snapshot'
import { boot } from '@/boot'

const canvasHost = ref<HTMLDivElement | null>(null)

onMounted(async () => {
  const pixi = await boot()
  canvasHost.value?.appendChild(pixi.canvas)
})
</script>

<template>
  <div class="relative inline-block">
    <!-- pixi canvas mounts here -->
    <div ref="canvasHost"></div>

    <!-- HUD overlay: reads snapshot store (one-way ECS->Vue) -->
    <div
      class="absolute top-2 left-2 rounded bg-black/50 px-3 py-1 font-mono text-sm text-emerald-300"
    >
      entities: {{ snapshot.entityCount }} · fps: {{ snapshot.fps }}
    </div>
  </div>
</template>
