import { getPayload } from 'payload'
import { headers as getHeaders } from 'next/headers.js'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import config from '@/payload.config'

interface CoursePageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params

  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })


  const { user } = await payload.auth({ headers })
  let detectedTeacherId = ''

  if (user?.email) {
    const { docs: matchingTeachers } = await payload.find({
      collection: 'teachers',
      where: {

        email: {
          equals: user.email,
        },
      },
      limit: 1,
    })
    
    if (matchingTeachers[0]) {
      detectedTeacherId = matchingTeachers[0].id
    }
  }

  const { docs: courses } = await payload.find({
    collection: 'courses',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const course = courses[0]
  if (!course) notFound()

  const { docs: lessons } = await payload.find({
    collection: 'lessons',
    where: { course: { equals: course.id } },
    sort: 'createdAt',
  })

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh', padding: '3rem 2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        
        <Link href="/courses" style={{ color: '#2563eb', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>
          &larr; Back to All Courses
        </Link>

        <header style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '2.5rem', marginTop: '1.5rem', marginBottom: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', color: '#111827', margin: '0 0 1rem 0' }}>
            {course.title}
          </h1>
          <p style={{ color: '#4b5563', fontSize: '1.1rem', lineHeight: '1.6', margin: '0 0 1.5rem 0' }}>
            {course.description}
          </p>
          <div style={{ display: 'inline-block', backgroundColor: '#ecfdf5', color: '#065f46', padding: '0.5rem 1rem', borderRadius: '6px', fontWeight: '700', fontSize: '1.1rem' }}>
            {course.price ? `$${course.price}` : 'Free'}
          </div>
        </header>

        <main style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '2.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', margin: '0 0 1.5rem 0', borderBottom: '2px solid #f3f4f6', paddingBottom: '0.75rem' }}>
            Course Curriculum ({lessons.length} Lessons)
          </h2>

          {lessons.length === 0 ? (
            <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No lessons uploaded yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {lessons.map((lesson, index) => {
                const lessonUrl = detectedTeacherId 
                  ? `/courses/${course.slug}/${lesson.id}?teacherId=${detectedTeacherId}`
                  : `/courses/${course.slug}/${lesson.id}`;

                return (
                  <div key={lesson.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ color: '#9ca3af', fontWeight: '600', minWidth: '24px' }}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span style={{ fontWeight: '600', color: '#111827' }}>
                        {lesson.title}
                      </span>
                    </div>

                    <Link href={lessonUrl} style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600', fontSize: '0.95rem' }}>
                      Start Lesson &rarr;
                    </Link>
                  </div>
                )
              })}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}