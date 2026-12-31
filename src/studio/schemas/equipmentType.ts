import {defineField, defineType} from 'sanity'
import {languageField} from './shared'

export const equipmentType = defineType({
  name: 'equipment',
  title: 'Accesorio',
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
      name: 'category',
      title: 'Tipo',
      type: 'string',
      options: {
        list: [
          {title: 'Molino', value: 'grinder'},
          {title: 'Balanza', value: 'scale'},
          {title: 'Método de preparación', value: 'brewer'},
          {title: 'Hervidor', value: 'kettle'},
          {title: 'Filtros', value: 'filter'},
          {title: 'Taza o termo', value: 'drinkware'},
          {title: 'Otro', value: 'other'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Qué es, en pocas palabras',
      type: 'string',
      description: 'Sale debajo del nombre. Por ejemplo: Balanza con temporizador',
    }),
    defineField({
      name: 'brand',
      title: 'Marca',
      type: 'string',
      description: 'Por ejemplo: Timemore, Hario',
    }),
    defineField({
      name: 'price',
      title: 'Precio',
      type: 'number',
      description: 'Colones en el documento en español, dólares en el de inglés.',
      validation: (rule) => rule.required().min(0),
    }),
    defineField({
      name: 'inStock',
      title: 'Disponible',
      type: 'boolean',
      initialValue: true,
      description: 'Apagalo para que salga como agotado.',
    }),
    defineField({
      name: 'image',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'body',
      title: 'Texto',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'specs',
      title: 'Ficha técnica',
      type: 'array',
      description: 'Escribila en el idioma de este documento.',
      of: [
        {
          type: 'object',
          name: 'spec',
          fields: [
            {
              name: 'label',
              title: 'Dato',
              type: 'string',
              description: 'Example: Burr type, Capacity, Max weight, Readability',
              validation: (rule) => rule.required(),
            },
            {
              name: 'value',
              title: 'Valor',
              type: 'string',
              description: 'Example: 38mm conical steel, 2 kg, 0.1 g',
              validation: (rule) => rule.required(),
            },
          ],
          preview: {
            select: {title: 'label', subtitle: 'value'},
          },
        },
      ],
    }),
    defineField({
      name: 'images',
      title: 'Más fotos',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {
            metadata: ['blurhash', 'lqip', 'palette', 'exif'],
          },
          fields: [
            {
              name: 'altText',
              title: 'Alternative Text',
              type: 'string',
              validation: (rule) => rule.required(),
            },
          ],
        },
      ],
    }),
  ],
  preview: {
    select: {title: 'name', subtitle: 'category', media: 'image', language: 'language'},
    prepare({title, subtitle, media, language}) {
      return {
        title: title,
        subtitle: [language?.toUpperCase(), subtitle].filter(Boolean).join(' · '),
        media: media,
      }
    },
  },
})
