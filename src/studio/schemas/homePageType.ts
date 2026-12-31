import {defineArrayMember, defineField, defineType} from 'sanity'
import {homeSectionNames} from './homeSections'

const MAX_VIDEO_MB = 12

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
          name: 'video',
          title: 'Video de fondo',
          type: 'file',
          options: {accept: 'video/mp4'},
          description: `Llena toda la portada, sin sonido y en repetición. Usá un MP4 horizontal de 10 a 20 segundos y menos de ${MAX_VIDEO_MB} MB. Si lo quitás, vuelve la foto.`,
          validation: (rule) =>
            rule.custom(async (video, {getClient}) => {
              const ref = (video as {asset?: {_ref: string}} | undefined)?.asset?._ref
              if (!ref) return true
              const bytes = await getClient({apiVersion: '2024-01-01'}).fetch<number | null>(
                '*[_id == $ref][0].size',
                {ref},
              )
              return (
                (bytes ?? 0) <= MAX_VIDEO_MB * 1024 * 1024 ||
                `El video pesa ${Math.round((bytes ?? 0) / 1024 / 1024)} MB y haría lenta la página. El máximo es ${MAX_VIDEO_MB} MB.`
              )
            }),
        }),
        defineField({
          name: 'image',
          title: 'Foto',
          type: 'image',
          description:
            'Una foto normal (JPG) llena toda la mitad derecha. Un PNG sin fondo queda sobre el rojo. Si queda vacía, sale la foto del barista. Con video, un JPG se ve mientras el video carga.',
          fields: [defineField({name: 'alt', title: 'Qué se ve en la foto', type: 'string'})],
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Inicio'})},
})
