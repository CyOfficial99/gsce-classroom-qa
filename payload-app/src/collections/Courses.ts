import type { CollectionConfig } from 'payload'
import { StatusCell } from '../components/StatusCell'

export const Courses: CollectionConfig = {
  slug: 'courses',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'published', 'price', 'courseStatus'], 
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true
      return {
        published: {
          equals: true,
        },
      }
    },
    create: ({ req: { user } }) => user?.role?.includes('admin') || false,
    update: ({ req: { user } }) => user?.role?.includes('admin') || false,
    delete: ({ req: { user } }) => user?.role?.includes('admin') || false,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'price', type: 'number' },
    { name: 'published', type: 'checkbox', defaultValue: false },
    
    {
      name: 'courseStatus',
      type: 'ui',
      admin: {
        components: {
          Cell: StatusCell,
        },
      },
    },
  ],
}