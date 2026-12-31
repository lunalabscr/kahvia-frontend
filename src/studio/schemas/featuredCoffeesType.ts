import {defineArrayMember, defineField, defineType} from 'sanity'
import {sameLanguage, uniqueReferences} from './shared'

export const featuredCoffeesType = defineType({
  name: 'featuredCoffees',
  title: 'Cafés destacados',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Título',
      type: 'string',
      validation: (rule) => rule.max(30).warning('Los títulos cortos se ven mejor'),
    }),
    defineField({name: 'subtitle', title: 'Frase', type: 'string'}),
    defineField({
      name: 'coffees',
      title: 'Cafés',
      type: 'array',
      description:
        'En el orden en que salen. El precio, los tamaños, las notas y la foto se cambian en Tienda, Cafés. Si queda vacío, salen todos.',
      of: [defineArrayMember({type: 'reference', to: [{type: 'product'}], options: sameLanguage})],
      validation: (rule) => rule.custom(uniqueReferences as never),
    }),
  ],
  preview: {prepare: () => ({title: 'Cafés destacados'})},
})
