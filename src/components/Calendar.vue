<template>
  <div class="calendar">
    <CalendarHeader
      :month="currentMonth"
      :year="currentYear"
      :locale="locale"
      @previous-month="previousMonth"
      @next-month="nextMonth"
    />
    <CalendarWeekdays :locale="locale" />
    <CalendarDays :days="calendarDays" @select-date="selectDate" />
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import CalendarHeader from './CalendarHeader.vue'
import CalendarWeekdays from './CalendarWeekdays.vue'
import CalendarDays from './CalendarDays.vue'
import { formatDate, parseDate, isToday } from '../utils/dateUtils'

const props = defineProps({
  modelValue: {
    type: String,
    default: null,
    validator: (value) => {
      if (!value) return true
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/
      return dateRegex.test(value)
    }
  },
  locale: {
    type: String,
    default: 'ru'
  }
})

const emit = defineEmits(['update:modelValue', 'date-selected'])

const currentMonth = ref(null)
const currentYear = ref(null)
const selectedDate = ref(null)

const calendarDays = computed(() => {
  const days = []
  const firstDay = new Date(currentYear.value, currentMonth.value, 1)
  const lastDay = new Date(currentYear.value, currentMonth.value + 1, 0)
  const daysInMonth = lastDay.getDate()
  const startingDayOfWeek = firstDay.getDay()

  const prevMonthLastDay = new Date(currentYear.value, currentMonth.value, 0).getDate()
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    const date = new Date(currentYear.value, currentMonth.value - 1, prevMonthLastDay - i)
    days.push({
      day: prevMonthLastDay - i,
      date: formatDate(date),
      isOtherMonth: true,
      isSelected: selectedDate.value ? formatDate(date) === selectedDate.value : false,
      isToday: isToday(date),
      key: `prev-${prevMonthLastDay - i}`
    })
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentYear.value, currentMonth.value, day)
    days.push({
      day: day,
      date: formatDate(date),
      isOtherMonth: false,
      isSelected: selectedDate.value ? formatDate(date) === selectedDate.value : false,
      isToday: isToday(date),
      key: `current-${day}`
    })
  }

  const remainingDays = 42 - days.length
  for (let day = 1; day <= remainingDays; day++) {
    const date = new Date(currentYear.value, currentMonth.value + 1, day)
    days.push({
      day: day,
      date: formatDate(date),
      isOtherMonth: true,
      isSelected: selectedDate.value ? formatDate(date) === selectedDate.value : false,
      isToday: isToday(date),
      key: `next-${day}`
    })
  }

  return days
})

const initializeFromCurrentDate = () => {
  const today = new Date()
  currentMonth.value = today.getMonth()
  currentYear.value = today.getFullYear()
  selectedDate.value = formatDate(today)
}

const initializeFromDate = (dateString) => {
  const date = parseDate(dateString)
  currentMonth.value = date.getMonth()
  currentYear.value = date.getFullYear()
  selectedDate.value = formatDate(date)
}

const previousMonth = () => {
  if (currentMonth.value === 0) {
    currentMonth.value = 11
    currentYear.value--
  } else {
    currentMonth.value--
  }
}

const nextMonth = () => {
  if (currentMonth.value === 11) {
    currentMonth.value = 0
    currentYear.value++
  } else {
    currentMonth.value++
  }
}

const selectDate = (dateString) => {
  selectedDate.value = dateString
  const selectedDateObj = parseDate(dateString)

  if (
    selectedDateObj.getMonth() !== currentMonth.value ||
    selectedDateObj.getFullYear() !== currentYear.value
  ) {
    currentMonth.value = selectedDateObj.getMonth()
    currentYear.value = selectedDateObj.getFullYear()
  }

  emit('update:modelValue', dateString)
  emit('date-selected', dateString)
}

watch(
  () => props.modelValue,
  (newValue) => {
    if (newValue) {
      initializeFromDate(newValue)
    } else {
      initializeFromCurrentDate()
    }
  },
  { immediate: true }
)

onMounted(() => {
  if (props.modelValue) {
    initializeFromDate(props.modelValue)
  } else {
    initializeFromCurrentDate()
  }
})
</script>

<style scoped>
.calendar {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 16px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell,
    sans-serif;
}
</style>
