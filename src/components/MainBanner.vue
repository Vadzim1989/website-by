<template>
  <section id="banner" class="main-banner">
    <div class="banner-wrapper">
      <div class="banner-info">
        <h1 class="banner-info-title">{{ $t('banner.infoTitle') }}</h1>
        <div class="banner-info-description">
          <p class="banner-info-subtitle">{{ $t('banner.subTitle') }}</p>
          <ul class="banner-list">
            <li class="banner-list-item" v-for="description in bannerList" :key="description">
              <img
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHZpZXdCb3g9IjAgMCAyMCAyMCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZmlsbC1ydWxlPSJldmVub2RkIiBjbGlwLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik05LjUxOTY1IDE0LjYyMDhMMTcuMzczIDYuNzY3NzNDMTguMDYyMSA2LjA3ODQ5IDE4LjA2MjEgNC45NTcyIDE3LjM3MyA0LjI2NzY1QzE3LjAzODYgMy45MzM3OSAxNi41OTQ4IDMuNzUgMTYuMTIzIDMuNzVDMTUuNjUwNiAzLjc1IDE1LjIwNjkgMy45MzM3OSAxNC44NzMgNC4yNjc2NUw4LjI2OTY1IDEwLjg3MDdMNS41MTc1OCA4LjExODUyQzUuMTgzNzIgNy43ODQ1IDQuNzM5OTkgNy42MDA1NiA0LjI2NzU4IDcuNjAwNTZDMy43OTUxNyA3LjYwMDU2IDMuMzUxNDQgNy43ODQ1IDMuMDE3NTggOC4xMTgzNkMyLjY4MzcyIDguNDUyMyAyLjUgOC44OTYxOCAyLjUgOS4zNjg1MkMyLjUgOS43MDU0MyAyLjU5MzM4IDEwLjAyNzkgMi43Njg1NSAxMC4zMDYzQzIuODM4NzUgMTAuNDE4MSAyLjkyMTc1IDEwLjUyMjggMy4wMTc1OCAxMC42MTg0TDcuMDIwMjYgMTQuNjIwOEM3LjM1NDEzIDE0Ljk1NDggNy43OTc4NSAxNS4xMzg1IDguMjY5NjUgMTUuMTM4NUM4Ljc0MjA3IDE1LjEzODUgOS4xODU3OSAxNC45NTQ4IDkuNTE5NjUgMTQuNjIwOFoiIGZpbGw9IiMwNjYyQjUiLz4KPC9zdmc+Cg=="
                alt="Синяя галочка"
                class="banner-item-img"
              />
              <span>{{ description }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const { tm } = useI18n()
const bannerList = computed(() => tm('banner.bannerListItems'))
</script>

<style lang="scss" scoped>
.main-banner {
  background-image: var(--image-banner);
  background-color: var(--bg-primary);
  background-position: 50%;
  background-repeat: no-repeat;
  background-size: cover;
  border-radius: 0 0 50px 50px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  padding: 70px 0 189px;
  width: 100%;

  .banner-wrapper {
    width: 80%;
    align-items: center;
    display: flex;
    height: 100%;
    margin: 0;
    padding: 0;

    .banner-info {
      width: 70%;
      min-height: 630px;

      .banner-info-title {
        font-size: 56px;
        font-weight: 800;
        line-height: 1em;
        margin-bottom: 20px;
      }
      .banner-info-description {
        display: flex;
        flex-direction: column;
        font-size: 26px;
        font-weight: 600;
        line-height: 33px;
        max-width: 504px;

        .banner-info-subtitle {
          all: unset;
          font-size: 28px;
          font-weight: 600;
          line-height: 34px;
          margin-bottom: 28px;
        }
        .banner-list {
          list-style-type: none;

          .banner-list-item {
            box-sizing: border-box;
            font-size: 22px;
            font-weight: 400;
            line-height: 25px;
            margin-bottom: 16px;
            padding-left: 32px;
            position: relative;

            .banner-item-img {
              position: absolute;
              left: 0;
              top: 0;
              width: 20px;
            }
          }
        }
      }
    }
  }
}
ul {
  list-style: disc;
}
ul,
li {
  margin: 0;
  padding: 0;
}

@media screen and (max-width: 768px) {
  .main-banner {
    padding: 40px 0 120px;
    border-radius: 0 0 30px 30px;

    .banner-wrapper {
      width: 90%;

      .banner-info {
        width: 90%;

        .banner-info-title {
          font-size: 36px;
          margin-bottom: 16px;
        }

        .banner-info-description {
          font-size: 20px;
          line-height: 26px;

          .banner-info-subtitle {
            font-size: 22px;
            line-height: 28px;
            margin-bottom: 20px;
          }

          .banner-list {
            .banner-list-item {
              font-size: 18px;
              line-height: 21px;
              margin-bottom: 12px;
            }
          }
        }
      }
    }
  }
}

@media screen and (max-width: 576px) {
  .main-banner {
    background-image: var(--image-banner-mobile);
    background-position: bottom;
    background-size: contain;
    padding: 30px 0 100px;
    border-radius: 0 0 20px 20px;

    .banner-wrapper {
      width: 92%;

      .banner-info {
        width: 100%;
        margin-bottom: 90vw;
        min-height: 500px;

        .banner-info-title {
          font-size: 28px;
          margin-bottom: 14px;
        }

        .banner-info-description {
          font-size: 18px;
          line-height: 24px;

          .banner-info-subtitle {
            font-size: 20px;
            line-height: 26px;
            margin-bottom: 18px;
          }

          .banner-list {
            .banner-list-item {
              font-size: 16px;
              line-height: 19px;
              margin-bottom: 10px;
            }
          }
        }
      }
    }
  }
}

@media screen and (max-width: 375px) {
  .main-banner {
    padding: 25px 0 80px;

    .banner-wrapper {
      .banner-info {
        .banner-info-title {
          font-size: 24px;
        }

        .banner-info-description {
          font-size: 16px;

          .banner-info-subtitle {
            font-size: 18px;
          }

          .banner-list {
            .banner-list-item {
              font-size: 14px;
              line-height: 17px;
            }
          }
        }
      }
    }
  }
}
</style>
