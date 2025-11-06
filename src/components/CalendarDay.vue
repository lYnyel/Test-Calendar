<template>
  <div
    :class="[
      'calendar-day',
      {
        'calendar-day--other-month': isOtherMonth,
        'calendar-day--selected': isSelected,
        'calendar-day--today': isToday
      }
    ]"
    @click="$emit('select', date)"
  >
    {{ day }}
  </div>
</template>

<script setup>
defineProps({
  day: {
    type: Number,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  isOtherMonth: {
    type: Boolean,
    default: false
  },
  isSelected: {
    type: Boolean,
    default: false
  },
  isToday: {
    type: Boolean,
    default: false
  }
})

defineEmits(['select'])
</script>

<style scoped>
.calendar-day {
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border-radius: 4px;
  font-size: 14px;
  color: #333;
  transition: all 0.2s;
  user-select: none;
}

.calendar-day:hover {
  background-color: #f0f0f0;
}

.calendar-day--other-month {
  color: #ccc;
}

.calendar-day--selected {
  background-color: #007bff;
  color: white;
  font-weight: 600;
}

.calendar-day--selected:hover {
  background-color: #0056b3;
}

.calendar-day--today {
  border: 2px solid #007bff;
  font-weight: 600;
}

.calendar-day--today.calendar-day--selected {
  border-color: #0056b3;
}
</style>

