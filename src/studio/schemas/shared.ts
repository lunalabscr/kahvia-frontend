import {defineField} from 'sanity'
import type {Reference, SanityDocument} from 'sanity'

export type Language = 'es' | 'en'

export const LANGUAGES: {id: Language; title: string}[] = [
  {id: 'es', title: 'Español'},
  {id: 'en', title: 'English'},
]

/** Singletons are one document per language, with ids such as `homePage-es`. */
export function documentLanguage(document: SanityDocument | undefined): Language {
  const language = document?.language
  if (language === 'en' || language === 'es') return language
  return document?._id?.endsWith('-en') ? 'en' : 'es'
}

/** Only offer documents in the same language, because prices differ by language. */
export const sameLanguage = {
  disableNew: true,
  filter: ({document}: {document: SanityDocument}) => ({
    filter: 'language == $language',
    params: {language: documentLanguage(document)},
  }),
}

export const uniqueReferences = (items: Reference[] | undefined) => {
  const ids = (items ?? []).map((item) => item?._ref)
  return new Set(ids).size === ids.length || 'Hay un elemento repetido'
}

export const languageField = defineField({
  name: 'language',
  title: 'Idioma',
  type: 'string',
  options: {
    list: [
      {title: 'Español', value: 'es'},
      {title: 'English', value: 'en'},
    ],
    layout: 'radio',
    direction: 'horizontal',
  },
  validation: (rule) => rule.required(),
})
