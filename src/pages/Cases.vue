<template>
  <main>
    <section class="main-wrapper">
      <div id="cases">
        <section class="cases-section">
          <div class="container">
            <div class="cases-header">
              <h2 class="cases-title">{{ $t('cases.title') }}</h2>
            </div>
            <div class="cases-grid">
              <!-- Smart City -->
              <div class="case-card">
                <div class="case-card-content">
                  <img src="/images/mug-round.svg" alt="My Smart City logo" class="case_img" />
                  <div class="case-text">
                    <h3 class="case-title">{{ $t('cases.projects.smartCity.title') }}</h3>
                    <p class="case-description">{{ $t('cases.projects.smartCity.description') }}</p>
                  </div>
                </div>
              </div>

              <!-- MOS.RU -->
              <div class="case-card">
                <div class="case-card-content">
                  <img src="/images/ic_mosru.svg" alt="MOS.RU logo" class="case_img" />
                  <div class="case-text">
                    <h3 class="case-title">{{ $t('cases.projects.mosRu.title') }}</h3>
                    <p class="case-description">{{ $t('cases.projects.mosRu.description') }}</p>
                  </div>
                </div>
              </div>

              <!-- Sberbank -->
              <div class="case-card">
                <div class="case-card-content">
                  <img src="/images/ic_sber.svg" alt="Sberbank logo" class="case_img" />
                  <div class="case-text">
                    <h3 class="case-title">{{ $t('cases.projects.sberbank.title') }}</h3>
                    <p class="case-description">{{ $t('cases.projects.sberbank.description') }}</p>
                  </div>
                </div>
              </div>

              <!-- MasterCard -->
              <div class="case-card">
                <div class="case-card-content">
                  <img src="/images/ic_mastercard.svg" alt="MasterCard logo" class="case_img" />
                  <div class="case-text">
                    <h3 class="case-title">{{ $t('cases.projects.mastercard.title') }}</h3>
                    <p class="case-description">
                      {{ $t('cases.projects.mastercard.description') }}
                    </p>
                  </div>
                </div>
              </div>

              <!-- MTS -->
              <div class="case-card">
                <div class="case-card-content">
                  <img src="/images/ic_mts.svg" alt="MTS logo" class="case_img" />
                  <div class="case-text">
                    <h3 class="case-title">{{ $t('cases.projects.mts.title') }}</h3>
                    <p class="case-description">{{ $t('cases.projects.mts.description') }}</p>
                  </div>
                </div>
              </div>

              <!-- Georgia Bank -->
              <div class="case-card">
                <div class="case-card-content">
                  <img
                    src="/images/ic_bank_gruzii.svg"
                    alt="Bank of Georgia logo"
                    class="case_img"
                  />
                  <div class="case-text">
                    <h3 class="case-title">{{ $t('cases.projects.georgiaBank.title') }}</h3>
                    <p class="case-description">
                      {{ $t('cases.projects.georgiaBank.description') }}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.cases-section {
  padding: 40px 0;
  background: var(--bg-primary);
  margin-bottom: 40px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.cases-header {
  text-align: center;
  margin-bottom: 72px;
}

.cases-title {
  font-size: 56px;
  font-weight: 800;
  margin: 0;
}

.cases-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
}

.case-card {
  flex: 1 1 calc(33.333% - 20px);
  background: var(--bg-develop);
  border-radius: 12px;
  box-shadow: 10px 10px 50px 3px rgba(39, 92, 141, 0.1);
  padding: 38px 48px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 10px 15px 60px 5px rgba(39, 92, 141, 0.15);
  }
}

.case-card-content {
  display: flex;
  align-items: flex-start;
  gap: 20px;
}

.case_img {
  width: 60px;
  height: 60px;
  object-fit: contain;
  flex-shrink: 0;
}

.case-text {
  flex: 1;
}

.case-title {
  font-size: 28px;
  font-weight: 600;
  margin: 0 0 15px 0;
  line-height: 1.2;
}

.case-description {
  font-size: 18px;
  color: var(--text-secondary);
  margin: 0;
  line-height: 1.4;
}

/* Адаптивность */
@media (max-width: 1024px) {
  .cases-header {
    margin-bottom: 50px;
  }

  .cases-title {
    font-size: 48px;
  }

  .case-card {
    flex: 1 1 calc(50% - 15px);
    padding: 30px 35px;
  }

  .case_img {
    width: 50px;
    height: 50px;
  }

  .case-title {
    font-size: 24px;
  }

  .case-description {
    font-size: 16px;
  }
}

@media (max-width: 768px) {
  .cases-section {
    padding: 30px 0;
  }

  .cases-title {
    font-size: 40px;
  }

  .case-card {
    flex: 1 1 100%;
    padding: 25px 30px;
  }

  .case_img {
    width: 45px;
    height: 45px;
  }

  .case-title {
    font-size: 22px;
  }

  .case-description {
    font-size: 15px;
  }
}

@media (max-width: 480px) {
  .cases-title {
    font-size: 32px;
  }

  .case-card {
    padding: 20px;
  }

  .case-card-content {
    gap: 15px;
  }

  .case_img {
    width: 40px;
    height: 40px;
  }

  .case-title {
    font-size: 20px;
  }

  .case-description {
    font-size: 14px;
  }
}
</style>
