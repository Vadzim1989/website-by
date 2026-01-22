<template>
  <section class="additional-info-wrapper">
    <div class="full-cycle-wrapper">
      <h2 class="full-cycle-title">{{ $t('developCycle.title') }}</h2>
      <div class="development-cycles-wrapper">
        <div class="development-cycles-item" v-for="item in developCyclesItems" :key="item">
          <h4 class="cycles-item-title">{{ item.title }}</h4>
          <p class="cycles-item-desc">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { tm } = useI18n()

const developCyclesItems = computed(() => tm('developCycle.developCyclesItems'))
</script>
<style lang="scss">
.additional-info-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 40px 0;

  .full-cycle-wrapper {
    display: flex;
    flex-direction: column;
    width: 100%;
    align-items: center;
    margin-bottom: 72px;

    .full-cycle-title {
      font-size: 56px;
      font-weight: 800;
      line-height: 1em;
      padding-bottom: 63px;
    }

    .development-cycles-wrapper {
      display: flex;
      flex-wrap: wrap;
      height: auto;
      justify-content: space-between;
      width: 100%;

      .development-cycles-item {
        background-color: var(--bg-develop);
        border-radius: 12px;
        box-shadow: 10px 10px 50px 3px rgba(39, 92, 141, 0.1);
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        margin-bottom: 30px;
        padding: 38px 48px;
        width: calc(33.33% - 20px);

        .cycles-item-title {
          font-size: 28px;
          font-weight: 600;
          line-height: 32px;
        }
        .cycles-item-desc {
          font-size: 18px;
          font-weight: 400;
          line-height: 23px;
          padding-bottom: 10px;
        }
      }
    }
  }
}

@media (max-width: 1024px) {
  .additional-info-wrapper {
    .full-cycle-wrapper {
      .full-cycle-title {
        font-size: 48px;
        padding-bottom: 20px;
        text-align: center;
      }

      .development-cycles-wrapper {
        .development-cycles-item {
          width: calc(50% - 15px);
          padding: 30px 35px;

          .cycles-item-title {
            font-size: 24px;
            line-height: 28px;
          }
          .cycles-item-desc {
            font-size: 16px;
            line-height: 22px;
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .additional-info-wrapper {
    .full-cycle-wrapper {
      .full-cycle-title {
        font-size: 40px;
        padding-bottom: 10px;
      }

      .development-cycles-wrapper {
        flex-direction: column;
        align-items: center;

        .development-cycles-item {
          width: 100%;
          max-width: 500px;
          padding: 25px 30px;
          margin-bottom: 20px;

          .cycles-item-title {
            font-size: 22px;
          }
          .cycles-item-desc {
            font-size: 15px;
          }
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .additional-info-wrapper {
    .full-cycle-wrapper {
      .full-cycle-title {
        font-size: 32px;
        padding-bottom: 10px;
      }

      .development-cycles-wrapper {
        .development-cycles-item {
          padding: 20px 20px;

          .cycles-item-title {
            font-size: 20px;
          }
          .cycles-item-desc {
            font-size: 14px;
            line-height: 20px;
          }
        }
      }
    }
  }
}
</style>
