<template>
  <Header />
  <RouterView />
  <Footer />
  <button v-if="showScrollButton" @click="scrollToTop" class="scroll-to-top">↑</button>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { RouterView } from 'vue-router'
import Header from './components/common/Header.vue'
import Footer from './components/common/Footer.vue'
import { useTheme } from './composables/useTheme'

const showScrollButton = ref(false)

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth',
  })
}

const checkScroll = () => {
  const header = document.getElementById('header')
  if (header) {
    const headerRect = header.getBoundingClientRect()
    showScrollButton.value = headerRect.bottom < 0
  }
}

onMounted(() => {
  useTheme()
  window.addEventListener('scroll', checkScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', checkScroll)
})
</script>

<style>
:root {
  /* Светлая тема */
  --bg-primary: #fff;
  --bg-secondary: #f6f9fd;
  --bg-tertiary: #ebf0fa;
  --text-primary: #000;
  --text-banners: #000000;
  --text-secondary: #666;
  --text-tertiary: #bab7b7;
  --accent-color: #0662b5;
  --accent-hover: #3374eb;
  --border-color: #f0f0f0;
  --shadow-color: rgba(0, 0, 0, 0.1);
  --overlay-color: rgba(0, 0, 0, 0.5);

  --bg-develop: #fff;

  --light-icon: url('/images/light.svg');
  --dark-icon: url('/images/dark.svg');

  --image-banner: url('/images/main-image.jpg');
  --image-banner-mobile: url('/images/main-image-mobile.jpg');
}

[data-theme='dark'] {
  /* Темная тема */
  --bg-primary: #000000;
  --bg-secondary: #2d2d2d;
  --bg-tertiary: #3a3a3a;
  --text-primary: #ffffff;
  --text-banners: #000000;
  --text-secondary: #b0b0b0;
  --text-tertiary: #808080;
  --accent-color: #4a9eff;
  --accent-hover: #6bb0ff;
  --border-color: #404040;
  --shadow-color: rgba(0, 0, 0, 0.5);
  --overlay-color: rgba(0, 0, 0, 0.7);

  --bg-develop: #2d2d2d;

  --image-banner: url('/images/main-image-dark.jpg');
  --image-banner-mobile: url('/images/main-image-mobile-dark.jpg');
}

body {
  font-family: 'Montserrat', sans-serif;
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  border: 0;
  width: 100%;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
}
main {
  align-items: center;
  background-color: var(--bg-primary);
  display: flex;
  flex-direction: column;
  width: 100%;
  transition: background-color 0.3s ease;
}

.main-wrapper {
  width: 80%;
}
.scroll-to-top {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 50px;
  height: 50px;
  background-color: var(--accent-color);
  color: white;
  border: none;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
  box-shadow: 0 2px 10px var(--shadow-color);
  transition:
    background-color 0.3s ease,
    box-shadow 0.3s ease;
}

.scroll-to-top:hover {
  background-color: var(--accent-hover);
}
</style>
