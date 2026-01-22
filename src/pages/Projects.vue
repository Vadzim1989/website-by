<template>
  <main>
    <section class="main-wrapper">
      <section class="projects-block">
        <div class="projects-title-block">
          <h1 class="projects-title">{{ t('projects.title') }}</h1>
          <div class="projects-desc">{{ t('projects.desc') }}</div>
        </div>
        <div class="project-item" v-for="project of projectsList" :key="project">
          <ProjectItem :project="project" />
        </div>
      </section>
    </section>
  </main>
</template>

<script setup>
//TODO move to new folder Project? with child ProjectItem

import { useI18n } from 'vue-i18n'
import ProjectItem from '@/pages/ProjectItem.vue'

const { t } = useI18n()
const projectsList = ['PGA', 'PGI', 'MAS']
</script>

<style lang="scss" scoped>
.projects-block {
  width: 100%;
  max-width: 1200px;
  padding: 0 32px;
  margin: 20px auto 40px;
}

.projects-title-block,
.project-item {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.projects-title-block {
  margin-bottom: 80px;
}

.project-item {
  margin-bottom: 90px;
}

.projects-title,
.projects-desc {
  width: calc(50% - 24px);
}

.projects-title {
  font-size: 58px;
  font-weight: 800;
  line-height: 58px;
}

.projects-desc {
  margin-top: 50px;
  font-size: 20px;
  font-weight: 600;
  line-height: 22px;
}

@media screen and (max-width: 1024px) {
  .projects-block {
    padding: 0 24px;
  }

  .projects-title {
    font-size: 46px;
    line-height: 50px;
  }

  .projects-desc {
    font-size: 16px;
    line-height: 24px;
  }
}

@media screen and (max-width: 768px) {
  .projects-block {
    padding: 0 16px;
  }

  .projects-title-block {
    flex-direction: column;
    margin-bottom: 40px;
  }

  .projects-title,
  .projects-desc {
    width: 100%;
  }

  .projects-title {
    font-size: 36px;
    line-height: 40px;
  }

  .projects-desc {
    margin-top: 20px;
    font-size: 15px;
    line-height: 20px;
  }

  .project-item {
    flex-direction: column;
    margin-bottom: 40px;
  }
}

@media screen and (max-width: 480px) {
  .projects-block {
    padding: 0 12px;
  }

  .projects-title {
    font-size: 30px;
    line-height: 34px;
  }
}
</style>
