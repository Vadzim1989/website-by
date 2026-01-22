import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './local'

const app = createApp(App);
const localization = await i18n();
app.use(localization);
app.use(router);

app.mount('#app');
