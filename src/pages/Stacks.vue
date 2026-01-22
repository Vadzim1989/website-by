<template>
  <main>
    <section class="main-wrapper">
      <section id="stacks" class="technologies-wrapper">
        <div class="technologies-title-block">
          <h4 class="technologies-title">{{ $t('stacks.title') }}</h4>
          <img src="/images/technologies.svg" alt="Technologies image" class="technologies-image" />
        </div>
        <div class="technologies-list">
          <div class="technologies-item" v-for="item in stackItems" :key="item">
            <h5 class="technologies-item-title">{{ item.title }}</h5>
            <ul>
              <li class="technologies-item-desc" v-for="value in item.descriptions" :key="value">
                {{ value }}
              </li>
            </ul>
          </div>
        </div>
      </section>
    </section>
  </main>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { tm } = useI18n()

const stackItems = computed(() => tm('stacks.stacksItems'))
</script>

<style lang="scss">
.technologies-wrapper {
  display: flex;
  justify-content: space-between;
  padding: 40px 0;
  width: 100%;
  flex-wrap: wrap;
  gap: 30px;

  .technologies-title-block {
    display: flex;
    flex-direction: column;
    width: calc(50% - 85px);

    .technologies-title {
      font-size: 56px;
      font-weight: 800;
    }

    .technologies-image {
      height: 408px;
      margin-left: -110px;
      margin-top: 70px;
    }
  }

  .technologies-list {
    align-content: flex-start;
    align-items: flex-start;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    width: calc(50% - 15px);

    .technologies-item {
      display: flex;
      flex-direction: column;
      margin-bottom: 41px;
      width: calc(50% - 15px);

      .technologies-item-title {
        font-size: 20px;
        font-weight: 800;
        line-height: 23px;
        margin-bottom: 10px;
      }
      ul {
        list-style: disc;
        padding-left: 0;

        .technologies-item-desc {
          font-size: 14px;
          line-height: 1.44em;
          list-style-position: inside;
          list-style-type: disc;
        }
      }
    }
  }
}

@media (max-width: 1024px) {
  .technologies-wrapper {
    flex-direction: column;
    align-items: center;
    padding: 30px 0;

    .technologies-title-block {
      width: 100%;
      align-items: center;
      text-align: center;

      .technologies-title {
        font-size: 42px;
      }

      .technologies-image {
        height: 320px;
        margin: 40px 0 0 0;
      }
    }

    .technologies-list {
      width: 100%;
      margin-top: 20px;

      .technologies-item {
        width: calc(50% - 10px);
        margin-bottom: 30px;

        .technologies-item-title {
          font-size: 16px;
          overflow-wrap: anywhere;
        }
        .technologies-item-desc {
          font-size: 13px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .technologies-wrapper {
    .technologies-list {
      .technologies-item {
        align-items: flex-start;
        text-align: left;

        .technologies-item-desc {
          font-size: 14px;
          line-height: 1.6em;
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .technologies-wrapper {
    .technologies-list {
      .technologies-item {
        align-items: flex-start;
        text-align: left;

        .technologies-item-desc {
          font-size: 15px;
          line-height: 1.7em;
        }
      }
    }
  }
}
</style>
