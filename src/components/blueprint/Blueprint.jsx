import React from 'react'

/**
 * Plain wrapper. The scroll "AI draws an outline" effect was removed; the tag, delay and class props
 * are kept so the existing call sites do not change.
 */
export default function Blueprint({ className = '', as: Tag = 'div', children }) {
  return <Tag className={className || undefined}>{children}</Tag>
}
