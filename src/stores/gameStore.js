import { defineStore } from 'pinia'

export const useGameStore = defineStore('game', {
  state: () => ({
    unlockedLevel: 1,
    lastLevel: 1,
  }),
})
