<template>
  <div class="pa-4">
    <v-list>
      <v-list-item title="Туры" prepend-icon="mdi-bus" />
      <v-list-item
        v-for="item in tourItems"
        :key="item.to"
        :to="item.to"
        :title="item.title"
        link
        class="pl-8"
      />
    </v-list>

    <v-list v-if="isAdmin">
      <v-list-item title="Администрирование" prepend-icon="mdi-cog" />
      <v-list-item
        v-for="item in adminItems"
        :key="item.to"
        :to="item.to"
        :title="item.title"
        link
        class="pl-8"
      />
    </v-list>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useTourStore } from '@/stores/useTourStore'

const store = useTourStore()
const isAdmin = computed(() => store.isAdmin)

const tourItems = [
  { title: 'Поиск туров', to: '/tours/search' },
  { title: 'Купленные туры', to: '/tours/my' }
]

const adminItems = [
  { title: 'Добавить тур', to: '/admin/add-tour' }
]
</script>