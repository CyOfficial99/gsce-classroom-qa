import type { CollectionConfig } from 'payload'

export const Questions: CollectionConfig = {
  slug: 'questions',
  admin: {
    useAsTitle: 'questionText',
    defaultColumns: ['lesson', 'teacherEmail', 'isAnswered', 'createdAt'],
  },
  access: {
    
    read: ({ req: { user } }) => !!user,
    create: ({ req: { user } }) => !!user,
    update: ({ req: { user } }) => user?.role?.includes('admin') || false, 
    delete: ({ req: { user } }) => user?.role?.includes('admin') || false,
  },
  fields: [
    {
      name: 'questionText',
      type: 'textarea',
      required: true,
      label: 'Teacher\'s Question',
    },
    {
      name: 'answerText',
      type: 'textarea',
      label: 'Admin Response',
    },
    {
      name: 'lesson',
      type: 'relationship',
      relationTo: 'lessons',
      required: true,
      hasMany: false,
    },
    {
      name: 'teacherEmail',
      type: 'email',
      required: true,
      label: 'Submitted By (Email)',
    },
    {
      name: 'isAnswered',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
  ],
}