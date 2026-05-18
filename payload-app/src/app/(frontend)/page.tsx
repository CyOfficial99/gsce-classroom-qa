import { headers as getHeaders } from 'next/headers.js'
import Link from 'next/link'
import { getPayload } from 'payload'
import React from 'react'
import config from '@/payload.config'

export default async function HomePage() {
  const headers = await getHeaders()
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  

  const { user } = await payload.auth({ headers })

  
  const { docs: courses } = await payload.find({
    collection: 'courses',
    where: {
      published: {
        equals: true,
      },
    },
    limit: 6, 
  })

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh', margin: 0 }}>
      
      {}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e5e7eb',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827', textDecoration: 'none' }}>
         GSCE Classroom
        </Link>
        
        <div>
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: '#4b5563', fontSize: '0.95rem' }}>Hi, <strong>{user.email}</strong></span>
              {user.role?.includes('admin') && (
              <a href={payloadConfig.routes.admin} style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#111827',
                color: '#ffffff',
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '0.9rem',
                fontWeight: '500'
              }}>
                Admin Dashboard
              </a>
              )}
            </div>
          ) : (
            <a href={`${payloadConfig.routes.admin}/login?redirect=/`} style={{
              padding: '0.5rem 1rem',
              backgroundColor: '#2563eb',
              color: '#ffffff',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '500',
              boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
            }}>
              Sign In
            </a>
          )}
        </div>
      </nav>

      {}
      <header style={{ textAlign: 'center', padding: '4rem 2rem', backgroundColor: '#ffffff' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#111827', marginBottom: '1rem' }}>
          Welcome to Learning Portal
        </h1>
        <p style={{ fontSize: '1.125rem', color: '#4b5563', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Access world-class lectures and resources taught directly by certified educators globally.
        </p>
        <Link href="/courses" style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: '#2563eb',
          color: '#ffffff',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: '600'
        }}>
          Browse All Courses &rarr;
        </Link>
      </header>

      {}
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
        <h2 style={{ fontSize: '1.75rem', fontWeight: '700', color: '#111827', marginBottom: '1.5rem' }}>
          Featured Courses
        </h2>

        {courses.length === 0 ? (
          <div style={{ padding: '3rem', backgroundColor: '#ffffff', borderRadius: '8px', textAlign: 'center', border: '1px solid #e5e7eb' }}>
            <p style={{ color: '#6b7280' }}>No courses are currently published. Access the Admin panel to create some!</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}>
            {courses.map((course) => (
              <div key={course.id} style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 1px 3px rgba(0,0,0,0.02)'
              }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', margin: '0 0 0.5rem', color: '#111827' }}>
                    {course.title}
                  </h3>
                  <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                    {course.description ? `${course.description.substring(0, 120)}...` : 'No summary provided.'}
                  </p>
                </div>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f3f4f6' }}>
                  <span style={{ fontSize: '1.25rem', fontWeight: '700', color: '#10b981' }}>
                    {course.price ? `$${course.price}` : 'Free'}
                  </span>
                  <Link href={`/courses/${course.slug}`} style={{
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    color: '#2563eb',
                    textDecoration: 'none'
                  }}>
                    Learn More &rarr;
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