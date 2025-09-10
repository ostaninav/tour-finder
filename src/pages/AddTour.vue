<template>
  <div class="add-tour-page">
    <h1 class="text-h4 mb-6">Добавить новый тур</h1>

    <v-form @submit.prevent="addTour" ref="form" v-model="valid">
      <v-row>
        <!-- Название -->
        <v-col cols="12" md="6">
          <v-text-field
            v-model="newTour.title"
            label="Название тура *"
            variant="outlined"
            :rules="[v => !!v || 'Обязательно']"
            required
          ></v-text-field>
        </v-col>

        <!-- Локация -->
        <v-col cols="12" md="6">
          <v-text-field
            v-model="newTour.location"
            label="Локация *"
            placeholder="Анталья, Турция"
            variant="outlined"
            :rules="[v => !!v || 'Обязательно']"
            required
          ></v-text-field>
        </v-col>

        <!-- Страна -->
        <v-col cols="12" md="6">
          <v-autocomplete
            v-model="newTour.country"
            :items="store.countries"
            label="Страна *"
            variant="outlined"
            :rules="[v => !!v || 'Обязательно']"
            required
          ></v-autocomplete>
        </v-col>

        <!-- Город -->
        <v-col cols="12" md="6">
          <v-autocomplete
            v-model="newTour.city"
            :items="filteredCities"
            label="Город *"
            variant="outlined"
            :rules="[v => !!v || 'Обязательно']"
            :disabled="!newTour.country"
            required
          ></v-autocomplete>
        </v-col>

        <!-- Месяц и год -->
        <v-col cols="12" md="6">
          <v-menu
            v-model="dateMenu"
            :close-on-content-click="false"
            transition="scale-transition"
            offset-y
            max-width="290px"
            min-width="290px"
          >
            <template v-slot:activator="{ props }">
              <v-text-field
                v-model="displayDate"
                label="Дата путешествия *"
                prepend-inner-icon="mdi-calendar"
                readonly
                variant="outlined"
                v-bind="props"
                :rules="[v => !!v || 'Обязательно']"
                required
              ></v-text-field>
            </template>
            <v-calendar
              v-model="newTour.date"
              type="month"
              @click:month="dateMenu = false"
            ></v-calendar>
          </v-menu>
        </v-col>

        <!-- Длительность -->
        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="newTour.duration"
            label="Длительность (дней) *"
            type="number"
            variant="outlined"
            :rules="[v => !!v || 'Обязательно', v => v > 0 || 'Больше 0']"
            required
          ></v-text-field>
        </v-col>

        <!-- Цена -->
        <v-col cols="12" md="6">
          <v-text-field
            v-model.number="newTour.price"
            label="Цена (₽) *"
            type="number"
            variant="outlined"
            :rules="[v => !!v || 'Обязательно', v => v > 0 || 'Больше 0']"
            required
          ></v-text-field>
        </v-col>

        <!-- Изображение -->
        <v-col cols="12" md="6">
          <v-text-field
            v-model="newTour.image"
            label="URL изображения"
            placeholder="https://picsum.photos/id/24/300/200"
            variant="outlined"
            hint="Оставьте пустым для случайного изображения"
          ></v-text-field>
        </v-col>
      </v-row>

      <!-- Кнопки -->
      <v-btn
        color="primary"
        type="submit"
        size="large"
        :loading="loading"
        :disabled="!valid"
      >
        Добавить тур
      </v-btn>
      <v-btn to="/tours/search" variant="outlined" class="ml-4">
        Отмена
      </v-btn>
    </v-form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTourStore } from '@/stores/useTourStore'

const router = useRouter()
const store = useTourStore()

// Форма
const valid = ref(false)
const loading = ref(false)
const dateMenu = ref(false)

// Новый тур
const newTour = ref({
  id: null,
  title: '',
  location: '',
  country: '',
  city: '',
  date: '', // формат YYYY-MM
  duration: null,
  price: null,
  image: ''
})

// Вычисляем отображаемую дату
const displayDate = computed(() => {
  if (!newTour.value.date) return ''
  const [year, month] = newTour.value.date.split('-')
  const date = new Date(year, month - 1)
  return new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(date)
})

// Города для выбранной страны
const filteredCities = computed(() => {
  return newTour.value.country
    ? store.citiesByCountry[newTour.value.country] || []
    : []
})

// Генерация ID
const generateId = () => {
  return store.tours.length > 0
    ? Math.max(...store.tours.map(t => t.id)) + 1
    : 1
}

// Добавление тура
const addTour = async () => {
  if (!valid.value) return

  loading.value = true

  try {
    // Генерация ID
    newTour.value.id = generateId()

    // Генерация изображения, если не указано
    if (!newTour.value.image) {
      const randomId = Math.floor(Math.random() * 100) + 1
      newTour.value.image = `https://picsum.photos/id/${randomId}/300/200`
    }

    // Добавляем тур в хранилище
    store.addTour({ ...newTour.value })

    // Переход
    await router.push('/tours/search')
  } catch (error) {
    console.error('Ошибка при добавлении тура:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.add-tour-page {
  max-width: 800px;
  margin: 0 auto;
}
</style>