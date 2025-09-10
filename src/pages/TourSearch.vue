<template>
  <div style="  margin-top: 64px;  margin-left: 250px; margin-right: 25px;">
    <!-- Форма поиска -->
    <v-card class="mb-8" elevation="4" rounded="lg">
      <v-card-title>Найди свой идеальный тур</v-card-title>
      <v-card-text>
        <v-row>
          <!-- Страна -->
          <v-col cols="12" md="4">
            <v-autocomplete
              v-model="search.country"
              :items="store.countries"
              label="Страна"
              variant="outlined"
              clearable
              @update:model-value="onCountryChange"
            ></v-autocomplete>
          </v-col>

          <!-- Город -->
          <v-col cols="12" md="4">
            <v-autocomplete
              v-model="search.city"
              :items="store.cities"
              label="Город"
              variant="outlined"
              clearable
              :disabled="!search.country"
            ></v-autocomplete>
          </v-col>

          <!-- Месяц и год -->
          <v-col cols="12" md="4">
            <v-menu
              v-model="menu"
              :close-on-content-click="false"
              transition="scale-transition"
              offset-y
              max-width="290px"
              min-width="290px"
            >
              <template v-slot:activator="{ props }">
                <v-text-field
                  v-model="displayDate"
                  label="Месяц и год путешествия"
                  prepend-inner-icon="mdi-calendar"
                  readonly
                  variant="outlined"
                  v-bind="props"
                ></v-text-field>
              </template>
              <v-calendar
                v-model="search.date"
                type="month"
                @click:month="menu = false"
              ></v-calendar>
            </v-menu>
          </v-col>
        </v-row>

        <!-- Кнопки: поиск + переключатель -->
        <v-row>
          <v-col cols="12" md="6">
            <v-btn
              color="primary"
              block
              size="large"
              @click="filterTours"
              append-icon="mdi-magnify"
            >
              Найти туры
            </v-btn>
          </v-col>

          <v-col cols="12" md="6">
            <v-btn-toggle v-model="viewMode" color="primary" mandatory variant="outlined" group>
              <v-btn value="cards" :prepend-icon="viewMode === 'cards' ? 'mdi-cards' : 'mdi-cards-outline'">
                Карточки
              </v-btn>
              <v-btn value="table" :prepend-icon="viewMode === 'table' ? 'mdi-table' : 'mdi-table-outline'">
                Таблица
              </v-btn>
            </v-btn-toggle>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <!-- Карточки туров -->
    <v-row v-if="viewMode === 'cards' && filteredTours.length > 0">
      <v-col
        v-for="tour in filteredTours"
        :key="tour.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card hover rounded="lg" elevation="2">
          <v-img
            :src="tour.image"
            height="200"
            cover
            gradient="to bottom, rgba(0,0,0,0), rgba(0,0,0,0.4)"
          >
            <v-card-title class="white--text">
              {{ tour.title }}
            </v-card-title>
          </v-img>
          <v-card-text>
            <div class="text-subtitle-1">📍 {{ tour.location }}</div>
            <div class="text-body-2 mt-2">📅 {{ tour.duration }} дней</div>
            <div class="text-body-2 mt-1">🗓 {{ store.formatDate(tour.date) }}</div>
            <div class="text-h6 mt-3 primary--text">
              {{ tour.price.toLocaleString() }} ₽
            </div>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              color="success"
              variant="outlined"
              size="small"
              @click="buyTour(tour)"
              :disabled="isAlreadyBought(tour)"
            >
              {{ isAlreadyBought(tour) ? 'Куплено' : 'Купить' }}
            </v-btn>
            <v-btn icon size="small" color="primary" @click="openEditDialog(tour)">
              <v-icon>mdi-pencil</v-icon>
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Таблица туров -->
    <v-table v-if="viewMode === 'table' && filteredTours.length > 0" class="elevation-1 mb-6">
      <thead>
        <tr>
          <th class="text-left">Название</th>
          <th class="text-left">Локация</th>
          <th class="text-left">Месяц</th>
          <th class="text-left">Длительность</th>
          <th class="text-right">Цена</th>
          <th class="text-center">Действия</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="tour in filteredTours" :key="tour.id">
          <td>{{ tour.title }}</td>
          <td>{{ tour.location }}</td>
          <td>{{ store.formatDate(tour.date) }}</td>
          <td>{{ tour.duration }} дней</td>
          <td class="text-right">{{ tour.price.toLocaleString() }} ₽</td>
          <td class="text-center">
            <v-btn
              icon
              size="small"
              color="success"
              :disabled="isAlreadyBought(tour)"
              @click="buyTour(tour)"
            >
              <v-icon>{{ isAlreadyBought(tour) ? 'mdi-check' : 'mdi-cart' }}</v-icon>
            </v-btn>
            <v-btn icon size="small" color="primary" @click="openEditDialog(tour)">
              <v-icon>mdi-pencil</v-icon>
            </v-btn>
          </td>
        </tr>
      </tbody>
    </v-table>

    <!-- Сообщение, если нет результатов -->
    <v-alert v-if="filteredTours.length === 0" type="info" class="mt-6">
      По вашему запросу туров не найдено.
    </v-alert>

    <!-- Диалог редактирования -->
    <v-dialog v-model="editDialog" max-width="600">
      <v-card>
        <v-card-title>Редактировать тур</v-card-title>
        <v-card-text>
          <v-row>
            <v-col cols="12">
              <v-text-field
                v-model="editedTour.title"
                label="Название"
                variant="outlined"
                :rules="[v => !!v || 'Обязательно']"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model="editedTour.location"
                label="Локация"
                variant="outlined"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-autocomplete
                v-model="editedTour.country"
                :items="store.countries"
                label="Страна"
                variant="outlined"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12" md="6">
              <v-autocomplete
                v-model="editedTour.city"
                :items="store.citiesByCountry[editedTour.country] || []"
                label="Город"
                variant="outlined"
                :disabled="!editedTour.country"
              ></v-autocomplete>
            </v-col>
            <v-col cols="12" md="6">
              <v-menu
                v-model="editMenu"
                :close-on-content-click="false"
                transition="scale-transition"
                offset-y
                max-width="290px"
                min-width="290px"
              >
                <template v-slot:activator="{ props }">
                  <v-text-field
                    v-model="editDisplayDate"
                    label="Месяц и год"
                    prepend-inner-icon="mdi-calendar"
                    readonly
                    variant="outlined"
                    v-bind="props"
                  ></v-text-field>
                </template>
                <v-calendar
                  v-model="editedTour.date"
                  type="month"
                  @click:month="editMenu = false"
                ></v-calendar>
              </v-menu>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="editedTour.duration"
                label="Длительность (дней)"
                type="number"
                variant="outlined"
              ></v-text-field>
            </v-col>
            <v-col cols="12" md="6">
              <v-text-field
                v-model.number="editedTour.price"
                label="Цена (₽)"
                type="number"
                variant="outlined"
              ></v-text-field>
            </v-col>
          </v-row>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn color="error" variant="outlined" @click="editDialog = false">Отмена</v-btn>
          <v-btn color="primary" variant="flat" @click="saveTour">Сохранить</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useTourStore } from '@/stores/useTourStore'

const store = useTourStore()

// Локальное состояние поиска
const search = ref({ ...store.search })

// Отображение даты в инпуте
const displayDate = computed(() => {
  if (!search.value.date) return ''
  return store.formatDate(search.value.date)
})

// Меню календаря
const menu = ref(false)

// Режим отображения
const viewMode = ref(store.viewMode)

// Диалог редактирования
const editDialog = ref(false)
const editedTour = ref({})
const editMenu = ref(false)

// Отображение даты в диалоге
const editDisplayDate = computed(() => {
  if (!editedTour.value.date) return ''
  return store.formatDate(editedTour.value.date)
})

// Отфильтрованные туры
const filteredTours = computed(() => store.filteredTours)

// При смене страны — сброс города
const onCountryChange = () => {
  if (!search.value.country) {
    search.value.city = ''
  }
}

// Фильтрация
const filterTours = () => {
  store.updateSearch(search.value)
}

// Покупка тура
const buyTour = (tour) => {
  if (!isAlreadyBought(tour)) {
    store.myTours.push({ ...tour })
  }
}

// Проверка, куплен ли тур
const isAlreadyBought = (tour) => {
  return store.myTours.some(t => t.id === tour.id)
}

// Открытие диалога редактирования
const openEditDialog = (tour) => {
  editedTour.value = { ...tour }
  editDialog.value = true
}

// Сохранение изменений
const saveTour = () => {
  store.updateTour(editedTour.value)
  editDialog.value = false
}

// Синхронизация viewMode с хранилищем
watch(viewMode, (newVal) => {
  store.setViewMode(newVal)
})
</script>

<style>
body {
  font-family: 'Roboto', sans-serif;
}
.v-card-title {
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.6);
}
</style>