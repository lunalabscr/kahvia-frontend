import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemas'
import {documentActions, newDocumentOptions, structure, templates} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Dos Tazas',
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? 'production',
  plugins: [structureTool({title: 'Contenido', structure})],
  schema: {types: schemaTypes, templates},
  document: {actions: documentActions, newDocumentOptions},
})
