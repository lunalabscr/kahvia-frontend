import {defineArrayMember, defineField, defineType} from 'sanity'
import type {FieldDefinition} from 'sanity'
import {sameLanguage, uniqueReferences} from './shared'

const titleField = defineField({
  name: 'title',
  title: 'Título',
  type: 'string',
  description: 'De una a tres palabras. Si queda vacío, sale el título de siempre.',
  validation: (rule) => rule.max(30).warning('Los títulos cortos se ven mejor'),
})

const subtitleField = defineField({name: 'subtitle', title: 'Frase', type: 'string'})

const photoField = defineField({
  name: 'image',
  title: 'Foto',
  type: 'image',
  options: {hotspot: true},
  description: 'Si queda vacía, sale la foto de siempre.',
  fields: [defineField({name: 'alt', title: 'Qué se ve en la foto', type: 'string'})],
})

function homeSection(name: string, title: string, hint: string, fields: FieldDefinition[] = []) {
  return defineType({
    name,
    title,
    type: 'object',
    fields: [
      defineField({
        name: 'visible',
        title: 'Mostrar en la página',
        type: 'boolean',
        initialValue: true,
      }),
      ...fields,
    ],
    preview: {
      select: {visible: 'visible'},
      prepare: ({visible}) => ({title, subtitle: visible === false ? 'Oculta' : hint}),
    },
  })
}

export const homeSectionTypes = [
  homeSection('featuredCoffeesSection', 'Cafés destacados', 'Se escogen en su propio documento'),
  homeSection('shippingSection', 'Envío y tueste', 'Los datos salen de Horario y envíos'),
  homeSection('accessoriesSection', 'Accesorios', 'Molinos, balanzas y lo que sumés', [
    titleField,
    subtitleField,
    defineField({
      name: 'items',
      title: 'Accesorios',
      type: 'array',
      description: 'En el orden en que salen. Si queda vacío, salen todos.',
      of: [
        defineArrayMember({type: 'reference', to: [{type: 'equipment'}], options: sameLanguage}),
      ],
      validation: (rule) => rule.custom(uniqueReferences as never),
    }),
  ]),
  homeSection('businessSection', 'Para tu negocio', 'Foto, texto y botón de WhatsApp', [
    titleField,
    defineField({name: 'text', title: 'Texto', type: 'text', rows: 4}),
    photoField,
  ]),
  homeSection('producersSection', 'Productores', 'Qué familias salen y en qué orden', [
    titleField,
    subtitleField,
    defineField({
      name: 'items',
      title: 'Productores',
      type: 'array',
      description: 'El primero sale más grande. Si queda vacío, salen todos.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'producer'}], options: sameLanguage})],
      validation: (rule) => rule.custom(uniqueReferences as never),
    }),
  ]),
  homeSection('aboutSection', 'Nosotros', 'Frase, texto y foto', [
    defineField({name: 'quote', title: 'Frase destacada', type: 'string'}),
    defineField({name: 'text', title: 'Texto', type: 'text', rows: 4}),
    photoField,
    defineField({
      name: 'story',
      title: 'Entrada del blog que cuenta la historia',
      type: 'reference',
      to: [{type: 'post'}],
      options: sameLanguage,
      description: 'A dónde lleva el botón "Nuestra historia".',
    }),
  ]),
  homeSection('blogSection', 'Blog', 'Las tres entradas más nuevas', [titleField, subtitleField]),
  homeSection('visitSection', 'Visitanos', 'Los datos salen de Horario y envíos', [
    titleField,
    photoField,
  ]),
]

export const homeSectionNames = homeSectionTypes.map((section) => section.name)
