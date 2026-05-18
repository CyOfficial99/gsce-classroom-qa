import 'dotenv/config'
import payload from 'payload'
import config from './payload.config'

const seed = async () => {
  await payload.init({
    config,
  })
  console.log('Clearing existing data...')

  await payload.delete({
    collection: 'users',
    where: {},
  })

  await payload.delete({
    collection: 'lessons',
    where: {},
  })

  await payload.delete({
    collection: 'teachers',
    where: {},
  })

  await payload.delete({
    collection: 'courses',
    where: {},
  })
  console.log('Seeding database...')

  const mathCourse = await payload.create({
    collection: 'courses',
    data: {
      title: 'Mathematics Fundamentals',
      slug: 'mathematics-fundamentals',
      description: 'Learn algebra, geometry, and equations.',
      price: 49,
      published: true,
    },
  })

  const englishCourse = await payload.create({
    collection: 'courses',
    data: {
      title: 'English Literature',
      slug: 'english-literature',
      description: 'Poetry, essays, and Shakespeare.',
      price: 39,
      published: true,
    },
  })

  const frenchCourse = await payload.create({
    collection: 'courses',
    data: {
      title: 'French for Beginners',
      slug: 'french-for-beginners',
      description: 'Basic French speaking and grammar.',
      price: 29,
      published: true,
    },
  })

  const historyCourse = await payload.create({
    collection: 'courses',
    data: {
      title: 'Advanced European History',
      slug: 'advanced-european-history',
      description: 'Historical events across Europe.',
      price: 59,
      published: false,
    },
  })

  const scienceCourse = await payload.create({
    collection: 'courses',
    data: {
      title: 'Internal Science Draft',
      slug: 'internal-science-draft',
      description: 'Unpublished science materials.',
      price: 99,
      published: false,
    },
  })

const lessons = [
  {
    title: 'Algebra Basics',
    description:
      'In this lesson you will learn about variables, algebraic expressions, and solving simple equations.',
    course: mathCourse.id,
    order: 1,
  },

  {
    title: 'Linear Equations',
    description:
      'This lesson introduces linear equations and teaches how to solve them step-by-step.',
    course: mathCourse.id,
    order: 2,
  },

  {
    title: 'Geometry Introduction',
    description:
      'Learn the foundations of geometry including shapes, angles, and measurements.',
    course: mathCourse.id,
    order: 3,
  },

  {
    title: 'Shakespeare Overview',
    description:
      'Explore the life and works of William Shakespeare and his influence on literature.',
    course: englishCourse.id,
    order: 1,
  },

  {
    title: 'Poetry Analysis',
    description:
      'Learn how to analyse poems, identify themes, and interpret literary techniques.',
    course: englishCourse.id,
    order: 2,
  },

  {
    title: 'French Greetings',
    description:
      'This lesson teaches common French greetings and everyday conversational phrases.',
    course: frenchCourse.id,
    order: 1,
  },

  {
    title: 'Numbers in French',
    description:
      'Learn how to count and pronounce numbers correctly in French.',
    course: frenchCourse.id,
    order: 2,
  },

  {
    title: 'World War I',
    description:
      'In this lesson you will learn about the causes of World War I, major battles, and its global impact.',
    course: historyCourse.id,
    order: 1,
  },

  {
    title: 'Physics Draft Lesson',
    description:
      'This draft lesson introduces basic physics concepts including force, motion, and energy.',
    course: scienceCourse.id,
    order: 1,
  },
]

  for (const lesson of lessons) {
    await payload.create({
      collection: 'lessons',
      data: {
        title: lesson.title,
        order: lesson.order,
        course: lesson.course,
        body: {
          root: {
            type: 'root',
            children: [
              {
                type: 'paragraph',
                version: 1,
                children: [
                  {
                    type: 'text',
                    text: lesson.description,
                    version: 1,
                  },
                ],
                direction: 'ltr',
                format: '',
                indent: 0,
                version: 1,
              },
            ],
            direction: 'ltr',
            format: '',
            indent: 0,
            version: 1,
          },
        },
      },
    })
  }

  const rawTeacherData = [
    {
      name: 'Andy Johnson',
      email: 'andy@example.com',
      purchasedCourses: [mathCourse.id, englishCourse.id],
    },
    {
      name: 'Kenny Dave',
      email: 'kenny@example.com',
      purchasedCourses: [frenchCourse.id],
    },
    {
      name: 'Lily Megan',
      email: 'lily@example.com',
      purchasedCourses: [],
    },
  ]


  for (const teacher of rawTeacherData) {
    await payload.create({
      collection: 'users',
      data: {
        email: teacher.email,
        password: 'password123', 
        role: 'user', 
      },
    })

    await payload.create({
      collection: 'teachers',
      data: {
        name: teacher.name,
        email: teacher.email,
        purchasedCourses: teacher.purchasedCourses,
      },
    })
  }

  await payload.create({
    collection: 'users',
    data: {
      email: 'admin@example.com',
      password: 'admin', 
      role: 'admin', 
    },
  })

  console.log('Seed complete!')
  process.exit(0)
}

seed()