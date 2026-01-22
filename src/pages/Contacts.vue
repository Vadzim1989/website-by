<template>
  <main>
    <section class="main-wrapper">
      <section id="contacts" class="contacts-item-block">
        <h2 class="contacts-title">{{ $t('contacts.title') }}</h2>
        <div class="contacts-block">
          <div class="contacts">
            <div class="contact-item">
              <span class="item-title">{{ $t('contacts.tel.title') }}</span>
              <a :href="'tel:' + $t('contacts.tel.linkNumber')" class="item-info">{{
                $t('contacts.tel.showNumber')
              }}</a>
            </div>
            <div class="contact-item">
              <span class="item-title">{{ $t('contacts.fax.title') }}</span>
              <a :href="'tel:' + $t('contacts.fax.linkNumber')" class="item-info">{{
                $t('contacts.fax.showNumber')
              }}</a>
            </div>
            <!-- <div class="contact-item">
              <span class="item-title">{{ $t('contacts.email.title') }}</span>
              <a :href="`mailto:${email}`" class="item-info">{{ email }}</a>
            </div> -->
          </div>
          <div class="address">
            <div class="contact-item">
              <span class="item-title">{{ $t('contacts.address.title') }}</span>
              <p class="item-info">
                {{ $t('contacts.address.info') }}
              </p>
            </div>
          </div>
        </div>
        <iframe
          data-v-541f0d9b=""
          title="map"
          src="https://yandex.ru/map-widget/v1/?um=constructor%3AafvUwB0GxNambJHuRBXiEdePG3HWfYAf&amp;source=constructor&amp;lang=ru_RU"
          frameborder="0"
          height="500"
          width="100%"
        ></iframe>
      </section>
    </section>
  </main>
</template>
<script setup>
// import { computed } from 'vue'
// import { useI18n } from 'vue-i18n'

// const { t } = useI18n()
// const email = computed(
//   () => `${t('contacts.email.address.account')}@${t('contacts.email.address.domain')}`,
// )
</script>
<style lang="scss">
.contacts-item-block {
  .contacts-title {
    font-size: 56px;
    font-weight: 800;
    padding-top: 30px;
  }

  .contacts-block {
    display: flex;
    justify-content: space-between;
    margin-bottom: 80px;
    width: 100%;

    .contacts,
    .address {
      display: flex;
      flex-direction: column;
      width: calc(50% - 15px);

      .contact-item {
        display: flex;
        flex-direction: column;
        padding-top: 20px;

        .item-title {
          font-size: 20px;
          line-height: 1.44em;
        }
        .item-info {
          color: var(--text-primary);
          font-size: 28px;
          font-weight: 700;
          line-height: 34px;
          -webkit-text-decoration: none;
          text-decoration: none;
        }
        .item-info:not(p) {
          cursor: pointer;
        }
      }
    }
  }

  .map-container {
    margin-bottom: 80px;
    width: 100%;
  }
}

@media (max-width: 1024px) {
  .contacts-item-block {
    .contacts-title {
      font-size: 48px;
    }

    .contacts-block {
      flex-wrap: wrap;
      gap: 20px;

      .contacts,
      .address {
        width: 100%;

        .contact-item {
          padding-top: 15px;
          align-items: flex-start;
          text-align: left;

          .item-title {
            font-size: 18px;
          }
          .item-info {
            font-size: 24px;
            line-height: 30px;
          }
        }
      }
    }

    .map-container {
      margin-bottom: 60px;
      iframe {
        height: 400px;
      }
    }
  }
}

@media (max-width: 768px) {
  .contacts-item-block {
    .contacts-title {
      font-size: 40px;
      text-align: left;
      margin-bottom: 30px;
    }

    .contacts-block {
      flex-direction: column;
      align-items: flex-start;

      .contacts,
      .address {
        width: 100%;

        .contact-item {
          align-items: flex-start;
          text-align: left;

          .item-title {
            font-size: 16px;
          }
          .item-info {
            font-size: 20px;
            line-height: 26px;
          }
        }
      }
    }

    .map-container {
      iframe {
        height: 350px;
      }
    }
  }
}

@media (max-width: 480px) {
  .contacts-item-block {
    .contacts-title {
      font-size: 32px;
      text-align: left;
    }

    .contacts-block {
      .contacts,
      .address {
        .contact-item {
          align-items: flex-start;
          text-align: left;

          .item-title {
            font-size: 14px;
          }
          .item-info {
            font-size: 18px;
            line-height: 24px;
          }
        }
      }
    }

    .map-container {
      iframe {
        height: 300px;
      }
    }
  }
}
</style>
