import type { CollectionConfig } from 'payload'

export const Lessons: CollectionConfig = {
  slug: 'lessons',

  access: {
    read: async ({ req, data, query }) => {
      if (req.user) return true

      const teacherId = query?.teacherId

      if (!teacherId) return false

      const teacher = await req.payload.findByID({
        collection: 'teachers',
        id: teacherId,
      })

      if (!teacher) return false

      const courseId = data?.course
      const hasAccess =
        teacher.purchasedCourses?.some(
          (c: any) => String(c) === String(courseId)
        )

      return hasAccess
    },

    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },

  fields: [
    { name: 'title', type: 'text', required: true },

    {
      name: 'body',
      type: 'richText',
    },

    {
      name: 'order',
      type: 'number',
    },

    {
      name: 'course',
      type: 'relationship',
      relationTo: 'courses',
      required: true,
    },
  ],
}