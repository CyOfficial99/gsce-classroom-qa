'use server'

import { getPayload } from 'payload'
import config from '@/payload.config'
import { revalidatePath } from 'next/cache'

export async function submitQuestion(formData: FormData) {
  const questionText = formData.get('questionText') as string
  const lessonId = formData.get('lessonId') as string
  const teacherEmail = formData.get('teacherEmail') as string
  const courseSlug = formData.get('courseSlug') as string

  if (!questionText || !lessonId || !teacherEmail) {
    throw new Error('Missing required question submission fields.')
  }

  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })


  await payload.create({
    collection: 'questions',
    data: {
      questionText,
      lesson: Number(lessonId), 
      teacherEmail,
    },
  })

  revalidatePath(`/courses/${courseSlug}/${lessonId}`)
}