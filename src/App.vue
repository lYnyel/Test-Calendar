<template>
  <div id="app">
    <div class="app-container">
      <h1>Vue Calendar Component</h1>

      <div class="demo-section">
        <h2>Пример использования</h2>

        <div class="controls">
          <div class="control-group">
            <label for="locale-select">Язык:</label>
            <select id="locale-select" v-model="locale">
              <option value="ru">Русский</option>
              <option value="en">English</option>
            </select>
          </div>

          <div class="control-group">
            <label for="date-input">Инициализация с датой (YYYY-MM-DD):</label>
            <input
              id="date-input"
              type="text"
              v-model="initialDate"
              placeholder="2024-01-15"
              @change="onDateChange"
            />
            <button @click="clearDate">Очистить</button>
          </div>
        </div>

        <div class="calendar-wrapper">
          <Calendar
            :model-value="selectedDate"
            :locale="locale"
            @date-selected="onDateSelected"
            @update:model-value="onDateUpdate"
          />
        </div>

        <div class="result-section">
          <h3>Выбранная дата:</h3>
          <p v-if="selectedDate" class="selected-date">{{ selectedDate }}</p>
          <p v-else class="no-date">Дата не выбрана</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Calendar from './components/Calendar.vue'

const locale = ref('ru')
const initialDate = ref('')
const selectedDate = ref(null)

const onDateSelected = (date) => {
  console.log('Дата выбрана:', date)
  selectedDate.value = date
}

const onDateUpdate = (date) => {
  selectedDate.value = date
}

const onDateChange = () => {
  if (initialDate.value) {
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/
    if (dateRegex.test(initialDate.value)) {
      selectedDate.value = initialDate.value
    } else {
      alert('Неверный формат даты. Используйте YYYY-MM-DD')
      initialDate.value = ''
    }
  }
}

const clearDate = () => {
  initialDate.value = ''
  selectedDate.value = null
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell,
    sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
}

#app {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
}

.app-container {
  background: white;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 32px;
  font-size: 32px;
}

h2 {
  color: #555;
  margin-bottom: 20px;
  font-size: 24px;
}

h3 {
  color: #666;
  margin-top: 24px;
  margin-bottom: 12px;
  font-size: 18px;
}

.demo-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.controls {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.control-group {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}

.control-group label {
  font-weight: 600;
  color: #333;
  min-width: 200px;
}

.control-group select,
.control-group input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  min-width: 200px;
}

.control-group button {
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background 0.2s;
}

.control-group button:hover {
  background: #0056b3;
}

.calendar-wrapper {
  display: flex;
  justify-content: center;
  padding: 20px;
}

.result-section {
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
}

.selected-date {
  font-size: 20px;
  font-weight: 600;
  color: #007bff;
  margin-top: 8px;
}

.no-date {
  color: #999;
  font-style: italic;
}
</style>
