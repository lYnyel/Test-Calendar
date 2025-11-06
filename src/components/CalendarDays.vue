<template>
  <div class="calendar-days">
    <CalendarDay
      v-for="day in days"
      :key="day.key"
      :day="day.day"
      :date="day.date"
      :is-other-month="day.isOtherMonth"
      :is-selected="day.isSelected"
      :is-today="day.isToday"
      @select="$emit('select-date', day.date)"
    />
  </div>
</template>

<script setup>
import CalendarDay from './CalendarDay.vue'

defineProps({
  days: {
    type: Array,
    required: true
  }
})

defineEmits(['select-date'])
</script>

<style scoped>
.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}
</style>

