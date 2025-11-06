<template>
  <div class="calendar-weekdays">
    <div
      v-for="day in weekdays"
      :key="day"
      class="calendar-weekday"
    >
      {{ day }}
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getWeekdays } from '../constants/locales'

const props = defineProps({
  locale: {
    type: String,
    default: 'ru'
  }
})

const weekdays = computed(() => getWeekdays(props.locale))
</script>

<style scoped>
.calendar-weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
  margin-bottom: 8px;
}

.calendar-weekday {
  text-align: center;
  font-size: 12px;
  font-weight: 600;
  color: #666;
  padding: 8px 0;
}
</style>

