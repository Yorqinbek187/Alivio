import i18next from 'i18next'

import uz from './locales/uz.json'
import en from './locales/en.json'
import ru from './locales/ru.json'

i18next.init({
  lng: 'en',
  fallbackLng: 'uz',
  resources: {
    uz: { translation: uz },
    en: { translation: en },
    ru: { translation: ru },
  },
})

export default i18next
