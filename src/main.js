import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { VCalendar } from 'vuetify/labs/VCalendar'

import router from './router' // ← импорт маршрутов

// Создание Pinia
const pinia = createPinia()

export default createVuetify({
  components: {
    VCalendar,
  },
})

// Иконки
import '@mdi/font/css/materialdesignicons.css'

const vuetify = createVuetify({
   components: {
    ...components,
    VCalendar // зарегистрировали вручную
  },
  directives,
theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#FF6F61',     // Яркий коралловый
          secondary: '#4DB6AC',   // Мятный
          accent: '#FF8A65',      // Светло-коралловый
          background: '#E0F7FA',  // Очень светлый мятный фон
          surface: '#FFFFFF',     // Белый фон карточек
          error: '#B00020',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00'
        }
      }
    }
  }
})

createApp(App).use(vuetify).use(pinia).use(router).mount('#app')