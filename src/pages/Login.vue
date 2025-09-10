<template>
  <v-app>
    <v-main class="d-flex align-center justify-center" style="min-height: 100vh">
      <v-card max-width="400" class="mx-auto pa-6" elevation="4">
        <v-card-title class="text-h5">Вход в систему</v-card-title>
        <v-card-text>
          <v-select
            v-model="role"
            :items="['user', 'admin']"
            label="Роль"
            variant="outlined"
          ></v-select>
        </v-card-text>
        <v-card-actions>
          <v-btn color="primary" block size="large" @click="login">
            Войти
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-main>
  </v-app>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTourStore } from '@/stores/useTourStore'

const role = ref('user')
const router = useRouter()
const store = useTourStore()

const login = () => {
  store.login(role.value)
  router.push('/tours/search')
}
</script>