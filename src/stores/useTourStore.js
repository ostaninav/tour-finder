// src/stores/useTourStore.js
import { defineStore } from 'pinia'

export const useTourStore = defineStore('tour', {
  state: () => ({
    // Авторизация
    role: null,

    // Все туры
    tours: [
      {
        id: 1,
        title: 'Пляжный отдых в Турции',
        location: 'Анталья, Турция',
        country: 'Турция',
        city: 'Анталья',
        duration: 7,
        price: 85000,
        date: '2025-06',
        image: 'https://picsum.photos/id/24/300/200'
      },
      {
        id: 2,
        title: 'Горные лыжи в Швейцарии',
        location: 'Церматт, Швейцария',
        country: 'Швейцария',
        city: 'Церматт',
        duration: 10,
        price: 320000,
        date: '2025-01',
        image: 'https://picsum.photos/id/180/300/200'
      },
      {
        id: 3,
        title: 'Экскурсии по Италии',
        location: 'Рим, Италия',
        country: 'Италия',
        city: 'Рим',
        duration: 8,
        price: 190000,
        date: '2025-04',
        image: 'https://picsum.photos/id/26/300/200'
      },
      {
        id: 4,
        title: 'Эко-тур в Непал',
        location: 'Катманду, Непал',
        country: 'Непал',
        city: 'Катманду',
        duration: 14,
        price: 150000,
        date: '2025-03',
        image: 'https://picsum.photos/id/16/300/200'
      },
      {
        id: 5,
        title: 'Круиз по Средиземному морю',
        location: 'Барселона → Афины',
        country: 'Испания',
        city: 'Барселона',
        duration: 12,
        price: 270000,
        date: '2025-05',
        image: 'https://picsum.photos/id/20/300/200'
      },
      {
        id: 6,
        title: 'Сафари в Танзании',
        location: 'Серенгети, Танзания',
        country: 'Танзания',
        city: 'Серенгети',
        duration: 9,
        price: 420000,
        date: '2025-02',
        image: 'https://picsum.photos/id/42/300/200'
      }
    ],

    // Купленные туры
    myTours: [],

    // Параметры поиска
    search: {
      country: '',
      city: '',
      date: ''
    },

    // Режим отображения
    viewMode: 'cards'
  }),

  getters: {
    isLoggedIn: (state) => !!state.role,
    isAdmin: (state) => state.role === 'admin',
    countries: () => ['Турция', 'Швейцария', 'Италия', 'Непал', 'Испания', 'Танзания'],
    citiesByCountry: () => ({
      'Турция': ['Анталья', 'Стамбул', 'Бодрум'],
      'Швейцария': ['Церматт', 'Женева', 'Цюрих'],
      'Италия': ['Рим', 'Венеция', 'Флоренция'],
      'Непал': ['Катманду', 'Покхара', 'Лукла'],
      'Испания': ['Барселона', 'Мадрид', 'Валенсия'],
      'Танзания': ['Серенгети', 'Дар-эс-Салам', 'Аруша']
    }),
    cities: (state) => {
      return state.search.country
        ? this.citiesByCountry[state.search.country] || []
        : []
    },
    filteredTours: (state) => {
      return state.tours.filter(tour => {
        const matchesCountry = !state.search.country || tour.country === state.search.country
        const matchesCity = !state.search.city || tour.city === state.search.city
        const matchesDate = !state.search.date || tour.date === state.search.date
        return matchesCountry && matchesCity && matchesDate
      })
    },
    formatDate: () => (dateStr) => {
      if (!dateStr) return ''
      const [year, month] = dateStr.split('-')
      const date = new Date(year, month - 1)
      return new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(date)
    }
  },

  actions: {
    login(userRole) {
      this.role = userRole
    },
    logout() {
      this.role = null
    },
    updateSearch(payload) {
      this.search = { ...this.search, ...payload }
    },
    setViewMode(mode) {
      this.viewMode = mode
    },
    addTour(tour) {
      this.tours.push(tour)
    },
    buyTour(tour) {
      this.myTours.push({ ...tour })
    },
    updateTour(updatedTour) {
      const index = this.tours.findIndex(t => t.id === updatedTour.id)
      if (index !== -1) {
        this.tours[index] = { ...updatedTour }
      }
    }
  }
})