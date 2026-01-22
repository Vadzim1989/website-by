<template>
  <footer class="footer">
    <section class="footer-wrapper">
      <div class="footer-info-container">
        <div class="social-block">
          <a href="https://www.linkedin.com/company/intervale/mycompany/" target="_blank">
            <img src="/images/linkeid_light.svg" alt="Linkedin icon" />
          </a>
        </div>
        <div class="terms-block">
          <span class="terms-and-year">{{ $t('footer.title', [new Date().getFullYear()]) }}</span>
        </div>
        <div class="social-block">
          <a href="https://vk.com/intervale" target="_blank">
            <img src="/images/vk_light.svg" alt="VK icon" class="social-image" />
          </a>
        </div>
      </div>
    </section>
  </footer>
</template>
<style lang="scss">
.footer {
  padding: 40px;

  .footer-wrapper {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;

    .footer-info-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 80%;
    }
  }
}
@media screen and (max-width: 600px) {
  .footer-info-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 90%;

    .social-block {
      order: 1;
      margin-right: 5px;
    }
    .terms-block {
      order: 2;
    }
  }
}
</style>
