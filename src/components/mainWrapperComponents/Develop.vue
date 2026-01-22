<template>
  <section class="specialist-container">
    <div class="company-score">
      <div class="stats">
        <span class="stats-numbers">{{ $t('companyScore.experience.number') }}</span>
        <div class="stats-description">
          <span>{{ $t('companyScore.experience.text') }}</span>
        </div>
      </div>
      <div class="stats">
        <span class="stats-numbers">{{ $t('companyScore.projects.number') }}</span>
        <div class="stats-description">
          <span>{{ $t('companyScore.projects.text') }}</span>
        </div>
      </div>
      <div class="stats">
        <span class="stats-numbers">{{ $t('companyScore.employees.number') }}</span>
        <div class="stats-description">
          <span>{{ $t('companyScore.employees.text') }}</span>
        </div>
      </div>
    </div>
    <div class="specialist-data">
      <div class="specialist-title-container">
        <h3 class="specialist-title">{{ $t('specialist.title') }}</h3>
        <div class="specialist-desc-block">
          <div class="specialist-desc-item">{{ $t('specialist.analitics') }}</div>
          <div class="specialist-desc-item">{{ $t('specialist.design') }}</div>
          <div class="specialist-desc-item">{{ $t('specialist.develop') }}</div>
          <div class="specialist-desc-item">{{ $t('specialist.testing') }}</div>
        </div>
      </div>
      <div class="specialist-desc-container">
        <p
          class="specialist-desc-container-item"
          v-for="item in specialistDescriptions"
          :key="item"
        >
          {{ item }}
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { tm } = useI18n()

const specialistDescriptions = computed(() => tm('specialist.specialistDescriptions'))
</script>
<style lang="scss" scoped>
.specialist-container {
  align-items: center;
  background-color: var(--bg-tertiary);
  border-radius: 30px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  margin-bottom: 71px;
  padding: 171px 40px 91px;
  width: 100%;

  .company-score {
    align-items: center;
    background-color: var(--bg-develop);
    border-radius: 30px;
    box-shadow: 10px 10px 50px 3px rgba(39, 92, 141, 0.1);
    box-sizing: border-box;
    display: flex;
    flex-wrap: wrap;
    height: 135px;
    justify-content: space-between;
    margin-bottom: 85px;
    margin-top: -215px;
    padding: 24px 48px;
    width: 95%;

    .stats {
      align-items: center;
      display: flex;
      width: auto;

      .stats-numbers {
        color: #0662b5;
        font-size: 68px;
        font-weight: 900;
        padding-right: 15px;
      }
      .stats-description {
        display: flex;
        flex-direction: column;
        font-size: 20px;
        font-weight: 700;
        text-align: left;
      }
    }
  }

  .specialist-data {
    display: flex;
    justify-content: space-between;
    width: 100%;

    .specialist-title-container {
      display: flex;
      flex-direction: column;
      width: 40%;

      .specialist-title {
        all: unset;
        font-size: 48px;
        font-weight: 800;
        line-height: 56px;
        margin-bottom: 27px;
      }

      .specialist-desc-block {
        display: flex;
        flex-wrap: wrap;
        gap: 16px 0;
        justify-content: space-between;
        width: 100%;

        .specialist-desc-item {
          align-items: center;
          background-color: #fff;
          border-radius: 50px;
          box-sizing: border-box;
          color: #004375;
          display: flex;
          font-size: 20px;
          font-weight: 400;
          justify-content: center;
          padding: 14px 0;
          width: calc(50% - 13px);
        }
      }
    }

    .specialist-desc-container {
      margin-top: 25px;
      display: flex;
      flex-direction: column;
      width: 50%;

      .specialist-desc-container-item {
        all: unset;
        font-size: 20px;
        font-weight: 400;
        line-height: 28px;
        margin-bottom: 44px;
        width: 100%;
      }
    }
  }
}

/* Десктоп средний (1024px - 1580px) */
@media (max-width: 1580px) and (min-width: 1025px) {
  .specialist-container {
    padding: 140px 35px 80px;

    .company-score {
      margin-top: -180px;
      padding: 20px 35px;
      height: auto;

      .stats {
        .stats-numbers {
          font-size: 56px;
        }

        .stats-description {
          font-size: 18px;
        }
      }
    }

    .specialist-data {
      .specialist-title-container {
        width: 45%;

        .specialist-title {
          font-size: 42px;
          line-height: 48px;
        }

        .specialist-desc-block {
          gap: 14px 0;

          .specialist-desc-item {
            font-size: 18px;
            padding: 12px 0;
            width: calc(50% - 10px);
          }
        }
      }

      .specialist-desc-container {
        width: 50%;

        .specialist-desc-container-item {
          font-size: 18px;
          line-height: 26px;
          margin-bottom: 36px;
        }
      }
    }
  }
}

/* Десктоп маленький (1280px - 1580px) */
@media (max-width: 1580px) and (min-width: 1281px) {
  .specialist-container {
    .company-score {
      .stats {
        .stats-numbers {
          font-size: 60px;
        }
      }
    }
  }
}

/* Планшеты горизонтальные (1024px - 1280px) */
@media (max-width: 1280px) and (min-width: 1025px) {
  .specialist-container {
    padding: 120px 30px 70px;

    .company-score {
      margin-top: -160px;
      padding: 18px 25px;

      .stats {
        .stats-numbers {
          font-size: 52px;
        }

        .stats-description {
          font-size: 16px;
        }
      }
    }

    .specialist-data {
      .specialist-title-container {
        .specialist-title {
          font-size: 38px;
          line-height: 44px;
        }

        .specialist-desc-block {
          .specialist-desc-item {
            font-size: 16px;
          }
        }
      }

      .specialist-desc-container {
        .specialist-desc-container-item {
          font-size: 17px;
          line-height: 24px;
        }
      }
    }
  }
}

@media (max-width: 1024px) {
  .specialist-container {
    padding: 120px 30px 60px;

    .company-score {
      height: auto;
      flex-wrap: wrap;
      padding: 20px;
      margin-top: -150px;
      gap: 20px;
      justify-content: center;

      .stats {
        flex: 1;
        min-width: 200px;
        justify-content: center;
        margin-bottom: 0;

        .stats-numbers {
          font-size: 48px;
          padding-right: 10px;
        }

        .stats-description {
          font-size: 16px;
          text-align: center;
        }
      }
    }

    .specialist-data {
      .specialist-title-container {
        width: 45%;

        .specialist-title {
          font-size: 36px;
          line-height: 42px;
        }

        .specialist-desc-block {
          gap: 12px;

          .specialist-desc-item {
            font-size: 16px;
            padding: 12px 0;
            width: calc(50% - 6px);
            margin-left: 0;
          }
        }
      }

      .specialist-desc-container {
        width: 50%;

        .specialist-desc-container-item {
          font-size: 16px;
          line-height: 24px;
          margin-bottom: 24px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .specialist-container {
    padding: 100px 20px 50px;

    .company-score {
      flex-direction: row;
      flex-wrap: wrap;
      margin-top: -130px;
      padding: 15px;
      gap: 15px;

      .stats {
        min-width: 150px;
        flex-direction: column;
        text-align: center;

        .stats-numbers {
          font-size: 40px;
          padding-right: 0;
          margin-bottom: 5px;
        }

        .stats-description {
          font-size: 14px;
        }
      }
    }

    .specialist-data {
      flex-direction: column;

      .specialist-title-container {
        width: 100%;
        margin-bottom: 30px;

        .specialist-title {
          font-size: 32px;
          line-height: 38px;
          text-align: left;
          margin-bottom: 20px;
        }

        .specialist-desc-block {
          justify-content: flex-start;
          gap: 12px;

          .specialist-desc-item {
            width: calc(50% - 6px);
            font-size: 14px;
            padding: 10px 0;
            margin-left: 0;
          }
        }
      }

      .specialist-desc-container {
        width: 100%;

        .specialist-desc-container-item {
          font-size: 15px;
          line-height: 22px;
          margin-bottom: 20px;
        }
      }
    }
  }
}

@media (max-width: 576px) {
  .specialist-container {
    padding: 80px 15px 40px;

    .company-score {
      margin-top: -100px;
      padding: 15px 10px;
      gap: 10px;

      .stats {
        min-width: 110px;

        .stats-numbers {
          font-size: 32px;
        }

        .stats-description {
          font-size: 12px;
        }
      }
    }

    .specialist-data {
      .specialist-title-container {
        .specialist-title {
          font-size: 28px;
          line-height: 34px;
          text-align: center;
        }

        .specialist-desc-block {
          flex-direction: column;
          gap: 10px;

          .specialist-desc-item {
            width: 100%;
            font-size: 14px;
            padding: 12px 0;
          }
        }
      }

      .specialist-desc-container {
        .specialist-desc-container-item {
          font-size: 14px;
          line-height: 20px;
          margin-bottom: 16px;
          text-align: center;
        }
      }
    }
  }
}

@media (max-width: 375px) {
  .specialist-container {
    padding: 60px 10px 30px;

    .company-score {
      margin-top: -80px;

      .stats {
        min-width: 90px;

        .stats-numbers {
          font-size: 28px;
        }

        .stats-description {
          font-size: 11px;
        }
      }
    }

    .specialist-data {
      .specialist-title-container {
        .specialist-title {
          font-size: 24px;
          line-height: 30px;
        }

        .specialist-desc-block {
          .specialist-desc-item {
            font-size: 13px;
            padding: 10px 0;
          }
        }
      }
    }
  }
}
</style>
