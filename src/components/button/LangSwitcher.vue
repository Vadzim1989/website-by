<template>
  <div class="language-switcher">
    <button @click="switchLanguage('ru')" :class="{ active: currentLanguage === 'ru' }">RU</button>
    <button @click="switchLanguage('en')" :class="{ active: currentLanguage === 'en' }">EN</button>
  </div>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
const { locale } = useI18n()

const currentLanguage = computed(() => locale.value)

const switchLanguage = (lang) => {
  locale.value = lang
}
</script>

<style lang="scss" scoped>
.language-switcher {
  display: flex;
  gap: 10px;

  button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 16px;
    font-weight: 600;
    padding: 5px 10px;
    transition: all 0.2s ease;
    color: var(--text-secondary);

    &:hover {
      color: var(--text-primary);
    }

    &.active {
      color: var(--accent-color);
    }
  }
}
</style>
