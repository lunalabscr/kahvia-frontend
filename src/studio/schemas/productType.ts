import {defineField, defineType} from 'sanity'
import {languageField} from './shared'

export const productType = defineType({
  name: 'product',
  title: 'Café',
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
      name: 'presentations',
      title: 'Tamaños y precios',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'presentation',
          fields: [
            {
              name: 'weight',
              title: 'Tamaño',
              type: 'string',
              description: 'Por ejemplo: 250g, 500g, 1kg',
              validation: (rule) => rule.required(),
            },
            {
              name: 'price',
              title: 'Precio',
              type: 'number',
              validation: (rule) => rule.required(),
            },
          ],
          preview: {
            select: {
              title: 'weight',
              subtitle: 'price',
            },
            prepare({title, subtitle}) {
              return {
                title: title,
                subtitle: subtitle ? String(subtitle) : '',
              }
            },
          },
        },
      ],
    }),
    defineField({
      name: 'tastingNotes',
      title: 'Notas de sabor',
      type: 'array',
      description: 'Hasta tres. Por ejemplo: Panela, Naranja, Cacao',
      of: [{type: 'string'}],
      validation: (rule) => rule.max(3).unique(),
    }),
    defineField({
      name: 'origin',
      title: 'Origen',
      type: 'string',
      description: 'El lugar. Por ejemplo: Naranjo, Costa Rica',
    }),
    defineField({
      name: 'process',
      title: 'Proceso',
      type: 'string',
    }),
    defineField({
      name: 'variety',
      title: 'Variedad',
      type: 'string',
      description: 'Por ejemplo: Catuaí, Geisha, Bourbon',
    }),
    defineField({
      name: 'roastLevel',
      title: 'Tueste',
      type: 'string',
    }),
    defineField({
      name: 'producer',
      title: 'Finca o productor',
      type: 'string',
    }),
    defineField({
      name: 'altitude',
      title: 'Altura (solo el número)',
      type: 'string',
    }),
    defineField({
      name: 'agtron',
      title: 'Agtron',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Foto',
      type: 'image',
    }),
    defineField({
      name: 'cutoutImage',
      title: 'Foto recortada',
      type: 'image',
      description:
        'La bolsa sola, en PNG sin fondo. Es la que mejor se ve en la portada y en las tarjetas.',
    }),
    defineField({
      name: 'body',
      title: 'Texto',
      type: 'array',
      of: [{type: 'block'}],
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
    select: {title: 'name', language: 'language', producer: 'producer', media: 'image'},
    prepare: ({title, language, producer, media}) => ({
      title,
      subtitle: [language?.toUpperCase(), producer].filter(Boolean).join(' · '),
      media,
    }),
  },
})
