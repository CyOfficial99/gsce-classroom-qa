'use client'

import React from 'react'

export const StatusCell: React.FC<{ rowData: any }> = ({ rowData }) => {
  const isPublished = rowData?.published

  const badgeStyle: React.CSSProperties = {
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    backgroundColor: isPublished ? '#d1fae5' : '#fee2e2',
    color: isPublished ? '#065f46' : '#991b1b',
    border: isPublished ? '1px solid #a7f3d0' : '1px solid #fca5a5',
  }

  return (
    <span style={badgeStyle}>
      {isPublished ? '● Published' : '○ Draft'}
    </span>
  )
}