import {defineField, defineType} from 'sanity'

export const shopSettingsType = defineType({
  name: 'shopSettings',
  title: 'Horario y envíos',
  type: 'document',
  groups: [
    {name: 'visit', title: 'Cafetería', default: true},
    {name: 'shipping', title: 'Envío y tueste'},
  ],
  fields: [
    defineField({
      name: 'place',
      title: 'Lugar',
      type: 'string',
      group: 'visit',
      description: 'Por ejemplo: Plaza Ficus, Florencia',
    }),
    defineField({name: 'region', title: 'Cantón y país', type: 'string', group: 'visit'}),
    defineField({name: 'mapsUrl', title: 'Enlace de Google Maps', type: 'url', group: 'visit'}),
    defineField({
      name: 'mainHours',
      title: 'Horario entre semana',
      type: 'string',
      group: 'visit',
      description: 'Por ejemplo: Lunes a viernes, 10 AM a 6 PM',
    }),
    defineField({
      name: 'otherHours',
      title: 'Horario de fin de semana',
      type: 'string',
      group: 'visit',
    }),
    defineField({
      name: 'roastDay',
      title: 'Día de tueste',
      type: 'string',
      group: 'shipping',
      description: 'Por ejemplo: martes. Si queda vacío, no se menciona el día.',
    }),
    defineField({
      name: 'shippingDetail',
      title: 'Detalle del envío',
      type: 'string',
      group: 'shipping',
      description:
        'Se lee debajo de "Envíos a todo Costa Rica". Por ejemplo: Por Correos, desde ₡2 500.',
    }),
  ],
  preview: {prepare: () => ({title: 'Horario y envíos'})},
})
