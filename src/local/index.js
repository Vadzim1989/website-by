import { createI18n } from 'vue-i18n'

async function getMessages() {
  const langs = ['en', 'ru']
  const settings = window?.settings
  const allowedLanguages = settings?.localization?.allowedLanguages ?? langs
  const defaultLang = settings?.localization?.defaultLang ?? 'ru'

  const options = {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  }

  try {
    const dictionaries = await Promise.all(
      langs.map(async (lang) => {
        try {
          const response = await fetch(`dictionary/${lang}.json`, options)
          if (!response.ok) {
            throw new Error(`Failed to load ${lang}.json: ${response.status}`)
          }
          const messages = await response.json()
          return messages
        } catch (error) {
          console.error(`Error loading dictionary for ${lang}:`, error)
          return {}
        }
      }),
    )

    const messages = {}
    allowedLanguages.forEach((lang, index) => {
      if (index < dictionaries.length) {
        messages[lang] = dictionaries[index]
      }
    })

    return { messages, defaultLang }
  } catch (error) {
    console.error('Error loading dictionaries:', error)
    const fallbackMessages = {}
    allowedLanguages.forEach((lang) => {
      fallbackMessages[lang] = {}
    })
    return { messages: fallbackMessages, defaultLang }
  }
}

async function i18n() {
  try {
    const { messages, defaultLang } = await getMessages()

    return createI18n({
      locale: defaultLang,
      fallbackLocale: 'ru',
      globalInjection: true,
      legacy: false,
      messages,
    })
  } catch (error) {
    console.error('Error initializing i18n:', error)
    return createI18n({
      locale: 'ru',
      fallbackLocale: 'ru',
      globalInjection: true,
      legacy: false,
      messages: {
        ru: {},
        en: {},
      },
    })
  }
}

export default i18n
