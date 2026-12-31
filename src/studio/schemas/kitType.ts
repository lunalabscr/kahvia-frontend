import {defineArrayMember, defineField, defineType} from 'sanity'
import {languageField, sameLanguage, uniqueReferences} from './shared'

export const kitType = defineType({
  name: 'kit',
  title: 'Kit',
  type: 'document',
  fields: [
    languageField,
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Dirección en la página',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Precio',
      type: 'number',
      description: 'Colones en el documento en español, dólares en el de inglés.',
      validation: (rule) => rule.required().positive(),
    }),
    defineField({
      name: 'inStock',
      title: 'Disponible',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'items',
      title: 'Qué trae',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{type: 'equipment'}, {type: 'product'}],
          options: sameLanguage,
        }),
      ],
      validation: (rule) => [
        rule.required().min(2).error('Un kit lleva al menos dos cosas'),
        rule.custom(uniqueReferences as never),
      ],
    }),
    defineField({
      name: 'coffeeDetail',
      title: 'Detalle del café',
      type: 'string',
      description: 'Por ejemplo: 250 g en grano',
    }),
    defineField({
      name: 'image',
      title: 'Foto del kit',
      type: 'image',
      options: {hotspot: true},
      description: 'Si queda vacía, se juntan las fotos de lo que trae.',
    }),
  ],
  preview: {
    select: {title: 'name', price: 'price', language: 'language', media: 'image'},
    prepare: ({title, price, language, media}) => ({
      title,
      subtitle: [language?.toUpperCase(), price].filter(Boolean).join(' · '),
      media,
    }),
  },
})
