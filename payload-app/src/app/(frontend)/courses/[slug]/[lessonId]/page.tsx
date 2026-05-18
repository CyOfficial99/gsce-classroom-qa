import { getPayload } from 'payload'
import { headers as getHeaders } from 'next/headers.js'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import React from 'react'
import config from '@/payload.config'
import { submitQuestion } from '../../actions'

export const dynamic = 'force-dynamic'

interface LessonPageProps {
  params: Promise<{
    slug: string
    lessonId: string
  }>
  searchParams: Promise<{
    teacherId?: string
  }>
}

export default async function LessonDetailPage({ params, searchParams }: LessonPageProps) {
  // Await incoming parameters
  const resolvedParams = await params
  const resolvedSearchParams = await searchParams

  const slug = resolvedParams.slug
  const lessonId = resolvedParams.lessonId
  const teacherId = resolvedSearchParams.teacherId

  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const { user } = await payload.auth({ headers })

  if (!user) {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2 style={{ color: '#111827', margin: '0 0 1rem 0', textAlign: 'center' }}>🔒 Authentication Required</h2>
          <p style={{ color: '#4b5563', marginBottom: '1.5rem', textAlign: 'center' }}>You must be logged in to view course contents.</p>
          <a href={`${payloadConfig.routes.admin}/login?redirect=/courses/${slug}/${lessonId}`} style={primaryBtnStyle}>
            Sign In to Account
          </a>
        </div>
      </div>
    )
  }

  let lesson
  try {
    lesson = await payload.findByID({
      collection: 'lessons',
      id: lessonId,
    })
  } catch (error) {
    notFound()
  }

  let hasPurchased = false

  if (teacherId) {
    try {
      const teacher = await payload.findByID({
        collection: 'teachers',
        id: teacherId,
      })

      if (teacher && teacher.purchasedCourses) {
        const targetCourseId = typeof lesson.course === 'object' && lesson.course !== null
          ? String(lesson.course.id)
          : String(lesson.course)

        hasPurchased = teacher.purchasedCourses.some((course) => {
          const checkId = typeof course === 'object' && course !== null 
            ? String(course.id) 
            : String(course)
          return checkId === targetCourseId
        })
      }
    } catch (e) {
      console.log(e)
    }
  }

  if (!hasPurchased) {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: '2.5rem' }}>🔒</span>
          </div>
          <h2 style={{ color: '#111827', margin: '0 0 0.5rem 0', textAlign: 'center' }}>{lesson.title}</h2>
          <p style={{ color: '#dc2626', fontWeight: '700', fontSize: '1rem', marginBottom: '1rem', textAlign: 'center', uppercase: 'true' }}>
            Premium Content Restricted
          </p>
          <p style={{ color: '#4b5563', marginBottom: '2rem', textAlign: 'center', lineHeight: '1.6', fontSize: '0.95rem' }}>
            This lesson belongs to a premium tier curriculum. Teachers must purchase access rights to view text streams and resource assets.
          </p>
          
          <button style={{ ...primaryBtnStyle, backgroundColor: '#10b981', border: 'none', cursor: 'pointer', marginBottom: '1.25rem' }}>
            Buy This Lesson ($49.00)
          </button>

          <div style={{ textAlign: 'center' }}>
            <Link href={`/courses/${slug}`} style={{ color: '#2563eb', textDecoration: 'none', fontSize: '0.9rem', fontWeight: '500' }}>
              &larr; Back to Course Overview
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const allQuestions = await payload.find({
    collection: 'questions',
    where: {
      lesson: { equals: lessonId },
    },
    sort: '-createdAt',
  })

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh', padding: '3rem 2rem' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <Link href={`/courses/${slug}`} style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500' }}>
          &larr; Back to Curriculum
        </Link>

        <main style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '12px', padding: '2.5rem', marginTop: '1.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '0.35rem 0.75rem', borderRadius: '12px', fontSize: '0.85rem', fontWeight: '700' }}>
              ✓ Purchased & Unlocked
            </span>
          </div>
          
          <h1 style={{ fontSize: '2.25rem', fontWeight: '800', color: '#111827', margin: '0 0 1.5rem 0' }}>
            {lesson.title}
          </h1>

          <div style={{ color: '#374151', fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '2.5rem', padding: '1.5rem', backgroundColor: '#f9fafb', borderRadius: '8px', border: '1px solid #f3f4f6' }}>
            {(() => {
              if (!lesson.body) return 'No content provided.'
              if (typeof lesson.body !== 'object') return lesson.body

              const extractText = (node: any): string => {
                if (!node) return ''
                if (node.text) return node.text
                if (node.children && Array.isArray(node.children)) {
                  return node.children.map(extractText).join(' ')
                }
                return ''
              }

              const parsedText = lesson.body.root?.children
                ? lesson.body.root.children.map(extractText).join('\n\n')
                : 'No structural content could be parsed.'

              return <p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{parsedText}</p>
            })()}
          </div>

          <button style={{ ...primaryBtnStyle, width: 'auto', padding: '0.75rem 2rem', cursor: 'pointer', marginBottom: '2rem' }}>
            Start Course Lesson &rarr;
          </button>

          {/* === 2. ADD THE VISUAL Q&A DISCUSSION INTERFACE HERE === */}
          <hr style={{ border: 'none', borderTop: '2px solid #e5e7eb', margin: '3rem 0' }} />

          <section>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', marginBottom: '1.5rem' }}>
              Lesson Q&A Discussion
            </h3>

            {/* FORM TO SUBMIT A NEW QUESTION */}
            <form action={submitQuestion} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              <input type="hidden" name="lessonId" value={lessonId} />
              <input type="hidden" name="teacherEmail" value={user.email} />
              <input type="hidden" name="courseSlug" value={slug} />

              <label style={{ fontWeight: '600', fontSize: '0.95rem', color: '#374151' }}>
                Ask a question about this lesson material:
              </label>
              <textarea 
                name="questionText" 
                required 
                placeholder="Type your question here..."
                style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid #d1d5db', fontFamily: 'inherit', minHeight: '100px', boxSizing: 'border-box' }}
              />
              <button type="submit" style={{ ...primaryBtnStyle, width: 'auto', alignSelf: 'flex-start', padding: '0.6rem 2rem', cursor: 'pointer' }}>
                Submit Question
              </button>
            </form>

            {/* DISPLAY THE RENDERED QUESTIONS PIPELINE */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {allQuestions.docs.length === 0 ? (
                <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No questions asked yet. Be the first!</p>
              ) : (
                allQuestions.docs.map((q: any) => (
                  <div key={q.id} style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.85rem' }}>
                      <span style={{ color: '#4b5563', fontWeight: '600' }}>{q.teacherEmail}</span>
                      <span style={{ color: '#9ca3af' }}>{new Date(q.createdAt).toLocaleDateString()}</span>
                    </div>
                    
                    <p style={{ color: '#111827', margin: '0 0 1rem 0', fontWeight: '500', fontSize: '1.05rem' }}>
                      ❓ {q.questionText}
                    </p>

                    {/* IF ADMIN HAS ANSWERED, SHOW RESPONSIVE ANSWER PILL */}
                    {q.answerText ? (
                      <div style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderLeft: '4px solid #2563eb', padding: '1rem', borderRadius: '0 6px 6px 0', marginTop: '0.5rem' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: '700', color: '#2563eb', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Official Admin Response:
                        </span>
                        <p style={{ color: '#374151', margin: '0.25rem 0 0 0', lineHeight: '1.5' }}>
                          {q.answerText}
                        </p>
                      </div>
                    ) : (
                      <span style={{ display: 'inline-block', backgroundColor: '#fef3c7', color: '#92400e', fontSize: '0.8rem', padding: '0.25rem 0.5rem', borderRadius: '4px', fontWeight: '600' }}>
                        ⏳ Pending administrative review
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}


const containerStyle: React.CSSProperties = { 
  fontFamily: 'system-ui, sans-serif', 
  backgroundColor: '#f9fafb', 
  minHeight: '100vh', 
  display: 'flex', 
  alignItems: 'center', 
  justifyContent: 'center', 
  padding: '2rem' 
}

const cardStyle: React.CSSProperties = { 
  backgroundColor: '#ffffff', 
  border: '1px solid #e5e7eb', 
  borderRadius: '12px', 
  padding: '2.5rem', 
  maxWidth: '460px', 
  width: '100%', 
  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.02)' 
}

const primaryBtnStyle: React.CSSProperties = { 
  display: 'block', 
  textAlign: 'center', 
  width: '100%', 
  padding: '0.75rem 1.2rem', 
  backgroundColor: '#2563eb', 
  color: '#ffffff', 
  borderRadius: '6px', 
  textDecoration: 'none', 
  fontSize: '1rem', 
  fontWeight: '600' 
}