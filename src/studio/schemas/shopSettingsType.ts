import {defineArrayMember, defineField, defineType} from 'sanity'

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
      name: 'expressZones',
      title: 'Zonas de express',
      type: 'array',
      group: 'shipping',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'expressCost',
      title: 'Costo del express',
      type: 'string',
      group: 'shipping',
      description: 'Como querés que se lea. Si queda vacío, no se muestra.',
    }),
    defineField({
      name: 'nationalShipping',
      title: 'Envío al resto del país',
      type: 'string',
      group: 'shipping',
      description: 'Cómo y cuánto cuesta. Si queda vacío, no se muestra.',
    }),
  ],
  preview: {prepare: () => ({title: 'Horario y envíos'})},
})
