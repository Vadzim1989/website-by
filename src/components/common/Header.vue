<template>
  <header id="header">
    <RouterLink class="brand_logo" :to="{ name: 'home' }"></RouterLink>
    <nav class="desktop-nav">
      <RouterLink class="desktop-nav-item" :to="{ name: 'home' }">
        {{ $t('nav.about') }}
      </RouterLink>
      <RouterLink class="desktop-nav-item" :to="{ name: 'stacks' }">
        {{ $t('nav.stacks') }}
      </RouterLink>
      <RouterLink class="desktop-nav-item" :to="{ name: 'cases' }">
        {{ $t('nav.cases') }}
      </RouterLink>
      <RouterLink class="desktop-nav-item" :to="{ name: 'projects' }">
        {{ $t('nav.projects') }}
      </RouterLink>
      <RouterLink class="desktop-nav-item" :to="{ name: 'contacts' }">
        {{ $t('nav.contacts') }}
      </RouterLink>
      <ThemeSwitcher />
      <LangSwitcher />
    </nav>
    <button class="burger-menu" @click="toggleMobileMenu" :class="{ active: isMobileMenuOpen }">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <nav class="mobile-nav" :class="{ active: isMobileMenuOpen }">
      <RouterLink class="mobile-nav-item" :to="{ name: 'home' }" @click="closeMobileMenu">
        {{ $t('nav.about') }}
      </RouterLink>
      <RouterLink class="mobile-nav-item" :to="{ name: 'stacks' }" @click="closeMobileMenu">
        {{ $t('nav.stacks') }}
      </RouterLink>
      <RouterLink class="mobile-nav-item" :to="{ name: 'cases' }" @click="closeMobileMenu">
        {{ $t('nav.cases') }}
      </RouterLink>
      <RouterLink class="mobile-nav-item" :to="{ name: 'projects' }" @click="closeMobileMenu">
        {{ $t('nav.projects') }}
      </RouterLink>
      <RouterLink class="mobile-nav-item" :to="{ name: 'contacts' }" @click="closeMobileMenu">
        {{ $t('nav.contacts') }}
      </RouterLink>
    </nav>

    <div class="overlay" :class="{ active: isMobileMenuOpen }" @click="closeMobileMenu"></div>
  </header>
</template>

<script setup>
import LangSwitcher from '@/components/button/LangSwitcher.vue'
import ThemeSwitcher from '@/components/button/ThemeSwitcher.vue'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const isMobileMenuOpen = ref(false)

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}
</script>

<style lang="scss" scoped>
header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  width: 90%;
  margin: 20px auto;
  position: relative;

  .brand_logo {
    background-image: url('/images/intervale-gomel.svg');
    background-repeat: no-repeat;
    background-size: contain;
    height: 20px;
    transition: all 0.2s ease;
    width: 290px;
    cursor: pointer;

    &:hover {
      opacity: 0.8;
    }
  }

  .desktop-nav {
    display: flex;
    gap: 40px;

    .desktop-nav-item {
      color: var(--text-primary);
      font-size: 17px;
      font-weight: 700;
      line-height: 22px;
      text-decoration: none;
      transition: all 0.2s ease;
      position: relative;
      margin-top: 3px;

      &:hover {
        color: var(--text-secondary);

        &::after {
          width: 100%;
        }
      }

      &::after {
        content: '';
        position: absolute;
        bottom: -5px;
        left: 0;
        width: 0;
        height: 2px;
        background-color: var(--text-primary);
        transition: width 0.3s ease;
      }

      &.router-link-active {
        color: var(--accent-color);

        &::after {
          width: 100%;
          background-color: var(--accent-color);
        }
      }
    }
  }

  .burger-menu {
    display: none;
    flex-direction: column;
    justify-content: space-between;
    width: 30px;
    height: 21px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    z-index: 1001;

    span {
      display: block;
      height: 3px;
      width: 100%;
      background-color: var(--text-primary);
      border-radius: 3px;
      transition: all 0.3s ease;
    }

    &.active {
      span:nth-child(1) {
        transform: translateY(9px) rotate(45deg);
      }
      span:nth-child(2) {
        opacity: 0;
      }
      span:nth-child(3) {
        transform: translateY(-9px) rotate(-45deg);
      }
    }
  }

  .mobile-nav {
    display: none;
    position: fixed;
    top: 0;
    right: -100%;
    width: 80%;
    max-width: 300px;
    height: 100vh;
    background: var(--bg-primary);
    flex-direction: column;
    padding: 80px 30px 30px;
    gap: 30px;
    z-index: 1000;
    transition:
      right 0.3s ease,
      background-color 0.3s ease;
    box-shadow: -5px 0 15px var(--shadow-color);

    &.active {
      right: 0;
    }

    .desktop-nav-item,
    .mobile-nav-item {
      color: var(--text-primary);
      font-size: 18px;
      font-weight: 700;
      text-decoration: none;
      padding: 10px 0;
      border-bottom: 1px solid var(--border-color);
      transition: all 0.2s ease;

      &:hover {
        color: var(--text-secondary);
      }

      &.router-link-active {
        color: var(--accent-color);
      }
    }
  }

  .overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: var(--overlay-color);
    z-index: -1;
    opacity: 0;
    transition: opacity 0.3s ease;

    &.active {
      opacity: 1;
      z-index: 999;
    }
  }
}

@media screen and (max-width: 1024px) {
  header {
    width: 92%;
    margin: 15px auto;

    .desktop-nav {
      gap: 30px;

      .desktop-nav-item {
        font-size: 16px;
      }
    }

    .brand_logo {
      width: 190px;
      height: 19px;
    }
  }
}

[data-theme='dark'] {
  header {
    .brand_logo {
      filter: brightness(0) saturate(100%) invert(100%);
    }
  }
}

@media screen and (max-width: 768px) {
  header {
    width: 92%;
    margin: 15px auto;

    .brand_logo {
      background-image: url('/images/intervale-gomel-mobile.svg');
    }

    .desktop-nav-item {
      display: none;
    }

    .burger-menu {
      display: flex;
    }

    .mobile-nav,
    .overlay {
      display: flex;
    }

    .brand_logo {
      width: 170px;
      height: 17px;
    }
  }
}

@media screen and (max-width: 576px) {
  header {
    width: 92%;
    margin: 12px auto;

    .brand_logo {
      width: 130px;
      height: 12px;
    }

    .mobile-nav {
      width: 85%;
      padding: 70px 20px 20px;
      gap: 25px;

      .mobile-nav-item {
        font-size: 16px;
        padding: 8px 0;
      }
    }
  }
}

@media screen and (max-width: 375px) {
  header {
    .brand_logo {
      width: 120px;
    }

    .mobile-nav {
      width: 90%;
      padding: 60px 15px 15px;
    }
  }
}
</style>
