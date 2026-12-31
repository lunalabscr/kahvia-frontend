import {defineField, defineType} from 'sanity'
import {sameLanguage} from './shared'

export const seasonalCoffeeType = defineType({
  name: 'seasonalCoffee',
  title: 'Café de temporada',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      title: 'Estado',
      type: 'string',
      description: 'Si está oculto, la página abre con la portada.',
      options: {
        list: [
          {title: 'Oculto', value: 'hidden'},
          {title: 'Próximamente', value: 'soon'},
          {title: 'Disponible', value: 'available'},
          {title: 'Agotado', value: 'soldOut'},
        ],
        layout: 'radio',
        direction: 'horizontal',
      },
      initialValue: 'hidden',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'coffee',
      title: 'Café',
      type: 'reference',
      to: [{type: 'product'}],
      options: sameLanguage,
      description:
        'Se escoge de Tienda, Cafés. De ahí salen el precio, las notas de sabor, el origen y la foto.',
      validation: (rule) =>
        rule.custom((coffee, {document}) =>
          coffee || document?.status === 'hidden' ? true : 'Escogé un café o dejalo oculto',
        ),
    }),
    defineField({
      name: 'availableFrom',
      title: 'Disponible desde',
      type: 'date',
      description: 'La fecha que se muestra cuando el estado es Próximamente.',
    }),
    defineField({
      name: 'hideAfter',
      title: 'Último día',
      type: 'date',
      description: 'Al día siguiente se oculta solo. Si queda vacío, no se oculta.',
      validation: (rule) => rule.min(rule.valueOfField('availableFrom')),
    }),
    defineField({
      name: 'label',
      title: 'Texto pequeño arriba del nombre',
      type: 'string',
      description: 'Por ejemplo: Café de temporada. Si queda vacío, cambia según el estado.',
    }),
    defineField({
      name: 'text',
      title: 'Texto',
      type: 'text',
      rows: 3,
      description: 'Si queda vacío, cambia según el estado.',
    }),
  ],
  preview: {
    select: {title: 'coffee.name', status: 'status', media: 'coffee.image'},
    prepare: ({title, status, media}) => ({
      title: title ?? 'Café de temporada',
      subtitle:
        {hidden: 'Oculto', soon: 'Próximamente', available: 'Disponible', soldOut: 'Agotado'}[
          status as string
        ] ?? 'Sin estado',
      media,
    }),
  },
})
