import {defineField, defineType} from 'sanity'
import {languageField} from './shared'

export const producerType = defineType({
  name: 'producer',
  title: 'Productor',
  type: 'document',
  fields: [
    languageField,
    defineField({
      name: 'name',
      title: 'Nombre',
      type: 'string',
      validation: (rule) => rule.required(),
      description: 'The name of the producer or farm (e.g., Don Elí).',
    }),
    defineField({
      name: 'slug',
      title: 'Dirección en la página',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
      description: 'Generated from the name, used for frontend routing.',
    }),
    defineField({
      name: 'location',
      title: 'Ubicación',
      type: 'string',
      description: 'Where the farm is located.',
    }),
    defineField({
      name: 'about',
      title: 'Sobre la finca',
      type: 'array',
      of: [
        {type: 'block'},
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
              description: 'Important for SEO and accessiblity.',
              validation: (rule) => rule.required(),
            },
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
            },
          ],
        },
      ],
      description:
        'Detailed text about the producer, their history, and their coffee processing methods.',
    }),
    defineField({
      name: 'dosTazasRelationship',
      title: 'Nuestra relación',
      type: 'array',
      of: [{type: 'block'}],
      description:
        'Text describing our specific relationship with them, how we source their beans, etc.',
    }),
    defineField({
      name: 'mainImage',
      title: 'Foto principal',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
          description: 'Required for accessibility and SEO.',
          validation: (rule) => rule.required(),
        },
      ],
    }),
    defineField({
      name: 'gallery',
      title: 'Galería',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative Text',
              description: 'Required for accessibility and SEO.',
              validation: (rule) => rule.required(),
            },
          ],
        },
      ],
      description: 'Upload multiple pictures of the farm.',
    }),
    defineField({
      name: 'seo',
      title: 'Buscadores',
      type: 'object',
      fields: [
        defineField({
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
        }),
        defineField({
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
        }),
        defineField({
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{type: 'string'}],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'location',
      media: 'mainImage',
    },
  },
})
