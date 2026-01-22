<template>
  <div class="theme-switcher">
    <button @click="toggleTheme" :class="['theme-button', `theme-${currentTheme}`]"></button>
  </div>
</template>

<script setup>
import { useTheme } from '@/composables/useTheme.js'

const { currentTheme, toggleTheme } = useTheme()
</script>

<style lang="scss" scoped>
.theme-switcher {
  display: flex;
  align-items: center;
}

.theme-button {
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  width: 24px;
  height: 24px;
  background-size: contain;
  background-position: center;
  background-repeat: no-repeat;

  &.theme-light {
    background-image: var(--light-icon);
  }

  &.theme-dark {
    background-image: var(--dark-icon);
  }
}
</style>
