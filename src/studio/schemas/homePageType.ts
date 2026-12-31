import {defineArrayMember, defineField, defineType} from 'sanity'
import {homeSectionNames} from './homeSections'

export const homePageType = defineType({
  name: 'homePage',
  title: 'Inicio',
  type: 'document',
  groups: [
    {name: 'sections', title: 'Secciones', default: true},
    {name: 'hero', title: 'Portada'},
  ],
  fields: [
    defineField({
      name: 'sections',
      title: 'Secciones de la página principal',
      type: 'array',
      group: 'sections',
      description: 'Arrastrá para cambiar el orden. Abrí una sección para editarla u ocultarla.',
      of: homeSectionNames.map((type) => defineArrayMember({type})),
      initialValue: homeSectionNames.map((_type) => ({_type, _key: _type, visible: true})),
      validation: (rule) =>
        rule.custom((sections) => {
          const types = ((sections ?? []) as {_type: string}[]).map((section) => section._type)
          return new Set(types).size === types.length || 'Hay una sección repetida'
        }),
    }),
    defineField({
      name: 'hero',
      title: 'Portada',
      type: 'object',
      group: 'hero',
      description: 'Abre la página cuando no hay café de temporada.',
      fields: [
        defineField({
          name: 'title',
          title: 'Título',
          type: 'string',
          validation: (rule) => rule.max(28).warning('Dos o tres palabras se ven mejor'),
        }),
        defineField({name: 'text', title: 'Texto', type: 'text', rows: 3}),
        defineField({
          name: 'image',
          title: 'Foto',
          type: 'image',
          description:
            'Una foto normal (JPG) llena toda la mitad derecha. Un PNG sin fondo queda sobre el rojo. Si queda vacía, sale la foto del barista.',
          fields: [defineField({name: 'alt', title: 'Qué se ve en la foto', type: 'string'})],
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Inicio'})},
})
