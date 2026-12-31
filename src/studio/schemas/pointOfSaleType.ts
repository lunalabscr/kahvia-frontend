import {defineField, defineType} from 'sanity'
import {languageField} from './shared'

export const pointOfSaleType = defineType({
  name: 'pointOfSale',
  title: 'Punto de venta',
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
      name: 'type',
      title: 'Tipo de lugar',
      type: 'string',
      options: {
        list: [
          {title: 'Coffee Shop', value: 'coffee-shop'},
          {title: 'Supermarket', value: 'supermarket'},
          {title: 'Restaurant / Cafe', value: 'restaurant'},
          {title: 'Online Retailer', value: 'online'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descripción',
      type: 'text',
      description: 'A brief description of this location (e.g., "Cozy cafe with a patio" or "Local supermarket aisle 4").',
    }),
    defineField({
      name: 'address',
      title: 'Dirección',
      type: 'string',
    }),
    defineField({
      name: 'city',
      title: 'Ciudad',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'googleMapsUrl',
      title: 'Enlace de Google Maps',
      type: 'url',
      description: 'Link so users can easily find directions',
    }),
    defineField({
      name: 'phone',
      title: 'Teléfono',
      type: 'string',
    }),
    defineField({
      name: 'website',
      title: 'Página web',
      type: 'url',
    }),
    defineField({
      name: 'image',
      title: 'Foto',
      type: 'image',
      options: {hotspot: true},
    }),
  ],
})
