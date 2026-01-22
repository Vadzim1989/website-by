<template>
  <section class="partners-wrapper">
    <section class="intro-wrapper">
      <div class="intro-description">{{ $t('partners.description') }}</div>
      <div class="partners-logo-container">
        <img
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzEiIGhlaWdodD0iNzAiIHZpZXdCb3g9IjAgMCA3MSA3MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzExMDVfMTU1MykiPgo8cGF0aCBkPSJNMC41MDAwMzEgMTcuNDg2NUMwLjUwMDAzMSA3LjgyODk2IDguMzI4OTkgMCAxNy45ODY1IDBINTIuOTU5NUM2Mi42MTcgMCA3MC40NDU5IDcuODI4OTYgNzAuNDQ1OSAxNy40ODY1VjUyLjQ1OTRDNzAuNDQ1OSA2Mi4xMTcgNjIuNjE3IDY5Ljk0NTkgNTIuOTU5NSA2OS45NDU5SDE3Ljk4NjVDOC4zMjg5OSA2OS45NDU5IDAuNTAwMDMxIDYyLjExNyAwLjUwMDAzMSA1Mi40NTk0VjE3LjQ4NjVaIiBmaWxsPSIjMDAyNDc2Ii8+CjxwYXRoIGZpbGwtcnVsZT0iZXZlbm9kZCIgY2xpcC1ydWxlPSJldmVub2RkIiBkPSJNMjQuNTA3NyAyMkwyMi4zNzg5IDI4LjI1MTFINTEuODcxOUw1NCAyMkgyNC41MDc3Wk0yMS4zMTQzIDMxLjM3NTVMMTkuMTg2IDM3LjYyNTJINDguNjc5TDUwLjgwNzMgMzEuMzc1NUgyMS4zMTQzWk0xOC4xMjgyIDQwLjc1MDdMMTYgNDdINDUuNDkyNEw0Ny42MTk1IDQwLjc1MDdIMTguMTI4MloiIGZpbGw9IndoaXRlIi8+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTEwNV8xNTUzIj4KPHJlY3Qgd2lkdGg9IjY5Ljk0NTkiIGhlaWdodD0iNjkuOTQ1OSIgZmlsbD0id2hpdGUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuNTAwMDMxKSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo="
          alt="vtb logo"
          class="partners-logo"
        />
        <img src="/images/logo-sber.svg" alt="sber logo" class="partners-logo" />
        <img src="/images/logo-rupost.svg" alt="rupost logo" class="partners-logo" />
        <img src="/images/logo-mosru.svg" alt="mosru logo" class="partners-logo" />
        <img src="/images/logo-uralsib.svg" alt="uralsib logo" class="partners-logo" />
        <img
          src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzEiIGhlaWdodD0iNzAiIHZpZXdCb3g9IjAgMCA3MSA3MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzExMDVfMTMzMCkiPgo8cGF0aCBkPSJNLTAuMDU5OTM2NSAxNy40ODY1Qy0wLjA1OTkzNjUgNy44Mjg5NiA3Ljc2OTAzIDAgMTcuNDI2NSAwSDUyLjM5OTVDNjIuMDU3IDAgNjkuODg2IDcuODI4OTYgNjkuODg2IDE3LjQ4NjVWNTIuNDU5NEM2OS44ODYgNjIuMTE3IDYyLjA1NyA2OS45NDU5IDUyLjM5OTUgNjkuOTQ1OUgxNy40MjY1QzcuNzY5MDMgNjkuOTQ1OSAtMC4wNTk5MzY1IDYyLjExNyAtMC4wNTk5MzY1IDUyLjQ1OTRWMTcuNDg2NVoiIGZpbGw9IiNGRjAwMDAiLz4KPHBhdGggZD0iTTQ5LjMxNzYgMzguNzkzNkM0OS4zMTc2IDI4LjA3MTUgNDEuODcyNyAxNS44NDU2IDM1LjM0NDQgMTUuODQ1NkMyOC44Mjc4IDE1Ljg0NTYgMjEuMzg1OCAyOC4wNzE1IDIxLjM4NTggMzguNzkzNkMyMS4zODU4IDQ2LjQxNjMgMjUuNjk5MSA1NC4wOTg3IDM1LjM0NDQgNTQuMDk4N0M0NS4wMDQyIDU0LjA5ODcgNDkuMzE3NiA0Ni40MTYzIDQ5LjMxNzYgMzguNzkzNloiIGZpbGw9IndoaXRlIi8+CjwvZz4KPGRlZnM+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMTEwNV8xMzMwIj4KPHJlY3Qgd2lkdGg9IjY5Ljk0NTkiIGhlaWdodD0iNjkuOTQ1OSIgZmlsbD0id2hpdGUiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuMzc4MzU3KSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo="
          alt="mts logo"
          class="partners-logo"
        />
        <img src="/images/logo-unicredit.svg" alt="unicredit logo" class="partners-logo" />
      </div>
    </section>
  </section>
</template>
<style lang="scss" scoped>
.partners-wrapper {
  width: 80%;
  margin: 0 auto;

  .intro-wrapper {
    align-items: center;
    background-color: var(--bg-secondary);
    border-radius: 30px;
    box-shadow: 10px 10px 50px 3px rgba(39, 92, 141, 0.1);
    box-sizing: border-box;
    display: flex;
    flex-direction: column-reverse;
    justify-content: space-between;
    margin-bottom: 40px;
    margin-top: -63px;
    padding: 45px 0;
    width: 100%;

    .intro-description {
      font-size: 28px;
      font-weight: 500;
      height: auto;
      line-height: 33px;
      padding: 0 30px;
      text-align: center;
      width: 90%;
    }

    .partners-logo-container {
      .partners-logo {
        width: 60px;
        height: 60px;
        margin: 0.9vw;
      }
    }
  }
}

@media screen and (max-width: 1024px) {
  .partners-wrapper {
    width: 85%;

    .intro-wrapper {
      margin-top: -50px;
      padding: 35px 0;
      border-radius: 25px;

      .intro-description {
        font-size: 24px;
        line-height: 29px;
        width: 85%;
      }

      .partners-logo-container {
        .partners-logo {
          width: 55px;
          height: 55px;
          margin: 0.8vw;
        }
      }
    }
  }
}

@media screen and (max-width: 768px) {
  .partners-wrapper {
    width: 90%;

    .intro-wrapper {
      margin-top: -40px;
      padding: 30px 0;
      border-radius: 20px;

      .intro-description {
        font-size: 20px;
        line-height: 25px;
        width: 90%;
        padding: 0 20px;
      }

      .partners-logo-container {
        .partners-logo {
          width: 40px;
          height: 40px;
          margin: 1vw;
        }
      }
    }
  }
}

@media screen and (max-width: 576px) {
  .partners-wrapper {
    width: 92%;

    .intro-wrapper {
      margin-top: -30px;
      padding: 25px 0;
      border-radius: 15px;
      margin-bottom: 30px;

      .intro-description {
        font-size: 18px;
        line-height: 22px;
        width: 95%;
        padding: 0 15px;
      }

      .partners-logo-container {
        .partners-logo {
          width: 25px;
          height: 25px;
          margin: 1.5vw;
        }
      }
    }
  }
}

@media screen and (max-width: 375px) {
  .partners-wrapper {
    .intro-wrapper {
      margin-top: -25px;
      padding: 20px 0;

      .intro-description {
        font-size: 16px;
        line-height: 20px;
      }

      .partners-logo-container {
        .partners-logo {
          width: 20px;
          height: 20px;
          margin: 2vw;
        }
      }
    }
  }
}
</style>
