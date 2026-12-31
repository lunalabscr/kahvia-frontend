import type {StructureBuilder, StructureResolver} from 'sanity/structure'
import type {DocumentActionsResolver, NewDocumentOptionsResolver, Template} from 'sanity'
import {
  BasketIcon,
  BookIcon,
  CalendarIcon,
  ClockIcon,
  HomeIcon,
  PackageIcon,
  PinIcon,
  StarIcon,
  UsersIcon,
  WrenchIcon,
} from '@sanity/icons'
import type {ComponentType} from 'react'
import {LANGUAGES} from './schemas/shared'

const SINGLETONS = new Set(['homePage', 'seasonalCoffee', 'featuredCoffees', 'shopSettings'])
const TRANSLATED = ['product', 'equipment', 'kit', 'producer', 'post', 'pointOfSale']

const singleton = (S: StructureBuilder, type: string, title: string, icon: ComponentType) =>
  S.listItem()
    .id(type)
    .title(title)
    .icon(icon)
    .child(
      S.list()
        .title(title)
        .items(
          LANGUAGES.map((language) =>
            S.listItem()
              .id(`${type}-${language.id}`)
              .title(language.title)
              .icon(icon)
              .child(
                S.document()
                  .schemaType(type)
                  .documentId(`${type}-${language.id}`)
                  .title(`${title} (${language.title})`),
              ),
          ),
        ),
    )

const collection = (S: StructureBuilder, type: string, title: string, icon: ComponentType) =>
  S.listItem()
    .id(type)
    .title(title)
    .icon(icon)
    .child(
      S.list()
        .title(title)
        .items(
          LANGUAGES.map((language) =>
            S.listItem()
              .id(`${type}-${language.id}`)
              .title(language.title)
              .icon(icon)
              .child(
                S.documentTypeList(type)
                  .title(`${title} (${language.title})`)
                  .filter('_type == $type && language == $language')
                  .params({type, language: language.id})
                  .initialValueTemplates([S.initialValueTemplateItem(`${type}-${language.id}`)]),
              ),
          ),
        ),
    )

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Dos Tazas')
    .items([
      S.divider().title('Página principal'),
      singleton(S, 'homePage', 'Inicio', HomeIcon),
      singleton(S, 'seasonalCoffee', 'Café de temporada', CalendarIcon),
      singleton(S, 'featuredCoffees', 'Cafés destacados', StarIcon),
      S.divider().title('Tienda'),
      collection(S, 'product', 'Cafés', BasketIcon),
      collection(S, 'equipment', 'Accesorios', WrenchIcon),
      collection(S, 'kit', 'Kits', PackageIcon),
      S.divider().title('Historias'),
      collection(S, 'producer', 'Productores', UsersIcon),
      collection(S, 'post', 'Blog', BookIcon),
      S.divider().title('Datos del negocio'),
      singleton(S, 'shopSettings', 'Horario y envíos', ClockIcon),
      collection(S, 'pointOfSale', 'Puntos de venta', PinIcon),
    ])

/** One template per language, so a new document starts in the list's language. */
export const templates = (previous: Template[]): Template[] => [
  ...previous.filter(({schemaType}) => !SINGLETONS.has(schemaType)),
  ...TRANSLATED.flatMap((type) =>
    LANGUAGES.map((language) => ({
      id: `${type}-${language.id}`,
      title: language.title,
      schemaType: type,
      value: {language: language.id},
    })),
  ),
]

export const newDocumentOptions: NewDocumentOptionsResolver = (previous, {creationContext}) =>
  creationContext.type === 'global'
    ? previous.filter(({templateId}) => !SINGLETONS.has(templateId))
    : previous

/** The fixed documents can be edited and published, never duplicated or deleted. */
export const documentActions: DocumentActionsResolver = (previous, {schemaType}) =>
  SINGLETONS.has(schemaType)
    ? previous.filter(({action}) => action !== 'duplicate' && action !== 'delete')
    : previous
