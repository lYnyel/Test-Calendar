export const LOCALES = {
  ru: {
    weekdays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
    months: [
      'Январь',
      'Февраль',
      'Март',
      'Апрель',
      'Май',
      'Июнь',
      'Июль',
      'Август',
      'Сентябрь',
      'Октябрь',
      'Ноябрь',
      'Декабрь'
    ]
  },
  en: {
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December'
    ]
  }
}

export const DEFAULT_LOCALE = 'ru'

export const getWeekdays = (locale) => {
  return LOCALES[locale]?.weekdays || LOCALES[DEFAULT_LOCALE].weekdays
}

export const getMonths = (locale) => {
  return LOCALES[locale]?.months || LOCALES[DEFAULT_LOCALE].months
}

export const getMonthName = (monthIndex, locale) => {
  const months = getMonths(locale)
  return months[monthIndex] || ''
}

