<template>
  <div class="project-item-container">
    <p class="project-item-title">
      {{ t(`projects.productItems.${props.project}.title`) }}
    </p>

    <p class="project-item-desc">
      {{ t(`projects.productItems.${props.project}.desc`) }}
    </p>

    <div>
      <span class="project-tech-item">
        {{ t('projects.web') }}
      </span>
    </div>

    <div class="project-details" :class="{ 'show-info': showInfo }">
      <div
        v-for="(section, sIndex) in tm(`projects.productItems.${props.project}.sections`)"
        :key="sIndex"
        class="project-section"
      >
        <p class="project-section-title">
          {{ section.title }}
        </p>

        <ul class="project-section-list">
          <li v-for="(item, i) in section.list" :key="i">
            {{ item }}
          </li>
        </ul>
      </div>

      <button
        v-if="presentationsMap[props.project]"
        class="btn-pdf"
        @click="downloadPresentation(props.project)"
      >
        {{ t('projects.pdf-btn') }}
      </button>
    </div>

    <div class="btn-toggle" @click="toggleInfo">
      <span>
        {{ showInfo ? t('projects.hideInfo') : t('projects.showInfo') }}
      </span>

      <span class="btn-toggle-arrow" :class="{ open: showInfo }" />
    </div>
  </div>

  <div class="projects-image-container">
    <img class="project-image" :src="getImageUrl(props.project)" alt="Project image" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useTheme } from '@/composables/useTheme'

const props = defineProps({
  project: String,
})

const { t, tm, locale } = useI18n()
const { currentTheme } = useTheme()

const showInfo = ref(false)

const toggleInfo = () => {
  showInfo.value = !showInfo.value
}

const getImageUrl = (project) => {
  if (currentTheme.value === 'dark') return `/images/projects/${project}-dark.jpg`
  return `/images/projects/${project}.jpg`
}

const presentationsMap = {
  PGA: true,
  PGI: true,
}

const downloadPresentation = (project) => {
  const url = `/pdf/${project}_${locale.value}.pdf`
  if (!url) return

  const link = document.createElement('a')
  link.href = url
  link.download = ''
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>

<style lang="scss" scoped>
.project-item-container {
  width: 50%;
}

.project-item-title {
  margin-bottom: 16px;
  font-size: 36px;
  line-height: 44px;
  font-weight: 800;
  color: #0662b5;
}

.project-item-desc {
  font-size: 20px;
  font-weight: 600;
  line-height: 27px;
  margin-bottom: 20px;
}

.btn-toggle-arrow {
  width: 12px;
  height: 12px;
  border-right: 2.5px solid currentColor;
  border-bottom: 2.5px solid currentColor;
  transform: translateY(-1px) rotate(45deg);
  transition: transform 0.25s ease;
}

.btn-toggle-arrow.open {
  transform: translateY(1px) rotate(-135deg);
}

.btn-toggle {
  margin-top: 18px;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 0;
  color: #0662b5;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  transition: color 0.2s ease;
}

.btn-toggle-arrow {
  width: 11px;
  height: 11px;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-1px) rotate(45deg);
  transition: transform 0.25s ease;
}

.btn-toggle-arrow.open {
  transform: translateY(1px) rotate(-135deg);
}

.project-details {
  margin-top: 20px;
  height: 0;
  opacity: 0;
  transition: all 0.4s ease-in-out;
  overflow: hidden;
  &.show-info {
    height: auto;
    opacity: 1;
  }
}

.project-section {
  margin-bottom: 24px;
}

.project-section-title {
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 10px;
  color: #0662b5;
}

.project-section-list {
  padding-left: 18px;
}

.project-section-list li {
  margin-bottom: 6px;
  font-size: 16px;
  line-height: 22px;
}

.btn-pdf {
  margin-top: 10px;
  margin-bottom: 12px;
  width: 220px;
  height: 53px;
  border-radius: 6px;
  border: 1px solid transparent;
  background-color: #3374eb;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-pdf:hover {
  background-color: #245fd1;
}

.project-tech-container {
  margin-top: 16px;
}

.project-tech-item {
  font-size: 16px;
  color: #bab7b7;
}

.projects-image-container {
  width: 50%;
  display: flex;
  justify-content: center;
  align-items: start;
}

.project-image {
  max-width: 90%;
  height: auto;
}

@media screen and (max-width: 768px) {
  .project-item-container,
  .projects-image-container {
    width: 100%;
  }

  .project-item-title {
    font-size: 24px;
    line-height: 30px;
  }

  .project-item-desc {
    font-size: 14px;
    line-height: 22px;
  }

  .project-image {
    max-width: 100%;
  }
}
</style>
