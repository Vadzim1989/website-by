<template>
  <section id="about" class="history-wrapper">
    <div class="history-info">
      <h2 class="history-info-title">{{ $t('history.aboutUs') }}</h2>
      <div class="history-info-description">{{ $t('history.aboutUsDescription') }}</div>
    </div>
    <div class="history-info">
      <h2 class="history-info-title">{{ $t('history.workApproach') }}</h2>
      <div class="history-info-description">
        <p>{{ $t('history.workApproachDescription1') }}</p>
        <p>{{ $t('history.workApproachDescription2') }}</p>
      </div>
    </div>
  </section>
</template>
<style lang="scss" scoped>
.history-wrapper {
  margin-bottom: 10px;
  padding: 2vw 0;
  width: 100%;

  .history-info {
    align-content: flex-start;
    align-items: flex-start;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-between;
    margin-bottom: 58px;

    .history-info-title {
      font-size: 56px;
      font-weight: 800;
      line-height: 52px;
      margin-bottom: 30px;
      max-width: calc(50% - 15px);
      min-width: calc(50% - 15px);
      padding-bottom: 0.5em;
    }
    .history-info-description {
      font-size: 20px;
      line-height: 26px;
      margin-bottom: 30px;
      max-width: calc(50% - 15px);
      min-width: calc(50% - 15px);
    }
  }
}

@media (max-width: 1024px) {
  .history-wrapper {
    .history-info {
      .history-info-title {
        font-size: 42px;
      }
      .history-info-description {
        font-size: 18px;
        line-height: 24px;
      }
    }
  }
}

@media (max-width: 768px) {
  .history-wrapper {
    padding: 5vw 0;

    .history-info {
      flex-direction: column;
      margin-bottom: 40px;

      .history-info-title,
      .history-info-description {
        max-width: 100%;
        min-width: 100%;
      }

      .history-info-title {
        font-size: 36px;
        line-height: 42px;
        margin-bottom: 20px;
      }

      .history-info-description {
        font-size: 17px;
        line-height: 25px;
      }
    }
  }
}

@media (max-width: 480px) {
  .history-wrapper {
    padding: 6vw 0;

    .history-info {
      margin-bottom: 30px;

      .history-info-title {
        font-size: 30px;
        line-height: 36px;
      }

      .history-info-description {
        font-size: 16px;
        line-height: 24px;
      }
    }
  }
}
</style>
