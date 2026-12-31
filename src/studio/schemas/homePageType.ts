import {defineArrayMember, defineField, defineType} from 'sanity'
import {homeSectionNames} from './homeSections'

const MAX_VIDEO_MB = 12

type HeroVariant = 'video' | 'photo' | 'drawing'
const variantOf = (hero: unknown) => (hero as {variant?: HeroVariant} | undefined)?.variant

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
          name: 'variant',
          title: 'Variante',
          type: 'string',
          description:
            'Elegí cómo se ve la portada. Lo que subas en las otras variantes se guarda para cuando las volvás a usar.',
          options: {
            list: [
              {title: 'Video de fondo', value: 'video'},
              {title: 'Foto', value: 'photo'},
              {title: 'Dibujo sobre rojo', value: 'drawing'},
            ],
            layout: 'radio',
            direction: 'horizontal',
          },
        }),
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
          description: `Llena toda la portada, sin sonido y en repetición. Usá un MP4 horizontal de 10 a 20 segundos y menos de ${MAX_VIDEO_MB} MB. Mientras no haya video, sale la foto.`,
          hidden: ({parent}) => variantOf(parent) !== 'video',
          validation: (rule) =>
            rule.custom(async (video, {getClient, parent}) => {
              if (variantOf(parent) !== 'video') return true
              const ref = (video as {asset?: {_ref: string}} | undefined)?.asset?._ref
              if (!ref) return 'Subí un video o elegí otra variante'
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
          name: 'photo',
          title: 'Foto',
          type: 'image',
          description:
            'Llena la mitad derecha. Si queda vacía, sale la foto del barista. En la variante de video se ve mientras el video carga.',
          hidden: ({parent}) => !['photo', 'video'].includes(variantOf(parent) ?? ''),
          fields: [defineField({name: 'alt', title: 'Qué se ve en la foto', type: 'string'})],
        }),
        defineField({
          name: 'image',
          title: 'Dibujo',
          type: 'image',
          options: {accept: 'image/png,image/svg+xml'},
          description: 'Un PNG o SVG claro y sin fondo. Si queda vacío, salen las dos tazas.',
          hidden: ({parent}) => variantOf(parent) !== 'drawing',
          fields: [defineField({name: 'alt', title: 'Qué se ve en el dibujo', type: 'string'})],
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Inicio'})},
})
