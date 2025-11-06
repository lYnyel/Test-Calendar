<template>
  <div class="calendar-header">
    <button
      class="calendar-nav-button"
      @click="$emit('previous-month')"
      aria-label="Previous month"
    >
      ◀
    </button>
    <div class="calendar-month-year">
      {{ monthName }} {{ year }}
    </div>
    <button
      class="calendar-nav-button"
      @click="$emit('next-month')"
      aria-label="Next month"
    >
      ▶
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getMonthName } from '../constants/locales'

const props = defineProps({
  month: {
    type: Number,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  locale: {
    type: String,
    default: 'ru'
  }
})

defineEmits(['previous-month', 'next-month'])

const monthName = computed(() => getMonthName(props.month, props.locale))
</script>

<style scoped>
.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e0e0e0;
}

.calendar-nav-button {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
  padding: 8px 12px;
  color: #333;
  transition: color 0.2s;
  border-radius: 4px;
}

.calendar-nav-button:hover {
  color: #007bff;
  background-color: #f0f0f0;
}

.calendar-nav-button:active {
  transform: scale(0.95);
}

.calendar-month-year {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}
</style>

