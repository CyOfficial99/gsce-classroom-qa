import type { CollectionConfig } from 'payload'

export const Teachers: CollectionConfig = {
  slug: 'teachers',
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'email', type: 'email' },

    {
      name: 'purchasedCourses',
      type: 'relationship',
      relationTo: 'courses',
      hasMany: true,
    },
  ],
}