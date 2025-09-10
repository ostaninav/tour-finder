<template>
  <v-app>
    <!-- Аппбар -->
    <v-app-bar color="primary" dark app>
      <v-app-bar-nav-icon
        v-if="isLoggedIn"
        @click="drawer = !drawer"
      />
      <v-app-bar-title>{{ title }}</v-app-bar-title>
      <v-spacer />
      <v-btn icon @click="logout" v-if="isLoggedIn">
        <v-icon>mdi-logout</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Боковая панель -->
    <v-navigation-drawer
      v-if="isLoggedIn"
      v-model="drawer"
      permanent
      app
      width="250"
    >
      <Sidebar />
    </v-navigation-drawer>

    <!-- Основной контент -->
    <v-main class="pa-6">
      <div class="main-container">
        <router-view />
      </div>
    </v-main>

    <!-- Футер на всю ширину -->
    <v-footer v-if="isLoggedIn" absolute padless class="bg-grey-lighten-3 text-center" style="z-index: 3000;">
      <v-container class="pa-4" fluid>
        <p class="text-body-2 mb-0">© 2025 TourFinder — ваш помощник в путешествиях</p>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTourStore } from '@/stores/useTourStore'
import Sidebar from '@/components/Sidebar.vue'

const router = useRouter()
const store = useTourStore()

const isLoggedIn = computed(() => store.isLoggedIn)
const title = computed(() => {
  const meta = router.currentRoute.value.meta
  return meta.title || 'Туры'
})

const drawer = computed({
  get: () => true,
  set: () => {}
})

const logout = () => {
  store.logout()
  router.push('/login')
}
</script>

<style scoped>
.v-main {
  min-height: 100vh;
}

.main-container {
  height: 100%;
  overflow-y: auto;
  padding-bottom: 60px;
}
</style>