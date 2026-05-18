import { getPayload } from 'payload'
import Link from 'next/link'
import React from 'react'
import config from '@/payload.config'

export default async function CoursesDirectoryPage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const { docs: courses } = await payload.find({
    collection: 'courses',
    where: {
      published: {
        equals: true,
      },
    },
    sort: '-createdAt', 
  })

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh', padding: '3rem 2rem' }}>
      <header style={{ maxWidth: '1200px', margin: '0 auto 3rem auto' }}>
        {}
        <Link href="/" style={{ color: '#2563eb', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '500' }}>
          &larr; Back to Home
        </Link>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111827', marginTop: '1rem', marginBottom: '0.5rem' }}>
          All Available Courses
        </h1>
        <p style={{ color: '#4b5563', fontSize: '1.1rem' }}>
          Explore our collection of expert-led courses.
        </p>
      </header>

      <main style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {courses.length === 0 ? (
          <div style={{ padding: '4rem 2rem', backgroundColor: '#ffffff', borderRadius: '8px', textAlign: 'center', border: '1px solid #e5e7eb' }}>
            <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>No courses are available at the moment. Please check back later!</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
            gap: '2rem'
          }}>
            {courses.map((course) => (
              <div key={course.id} style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '12px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                transition: 'transform 0.2s ease',
              }}>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '700', margin: '0 0 0.75rem 0', color: '#111827' }}>
                    {course.title}
                  </h2>
                  <p style={{ color: '#4b5563', fontSize: '1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {course.description ? course.description : 'No course overview description provided.'}
                  </p>
                </div>

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  marginTop: 'auto',
                  paddingTop: '1.25rem', 
                  borderTop: '1px solid #f3f4f6' 
                }}>
                  <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#059669' }}>
                    {course.price ? `$${course.price}` : 'Free'}
                  </span>
                  
                  {}
                  <Link href={`/courses/${course.slug}`} style={{
                    padding: '0.6rem 1.2rem',
                    backgroundColor: '#2563eb',
                    color: '#ffffff',
                    borderRadius: '6px',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    fontWeight: '600',
                    boxShadow: '0 1px 2px rgba(0, 0, 0, 0.05)'
                  }}>
                    View Details &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}