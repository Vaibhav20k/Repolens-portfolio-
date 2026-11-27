import React from 'react'

/**
 * Organisation name for an experience entry. When the entry has `orgLinks`
 * (e.g. Magppie and Sunrooof) each name opens its own site in a new tab;
 * otherwise it is plain text.
 */
export default function OrgLinks({ exp }) {
  if (!exp.orgLinks?.length) return exp.org
  return exp.orgLinks.map((l, i) => (
    <React.Fragment key={l.url}>
      {i > 0 && (i === exp.orgLinks.length - 1 ? ' and ' : ', ')}
      <a
        href={l.url}
        target="_blank"
        rel="noopener noreferrer"
        className="clickable"
        style={{ color: 'inherit', textDecoration: 'underline', textDecorationColor: 'var(--color-accent-line)', textUnderlineOffset: '0.2em' }}
        aria-label={`${l.label} website (opens in a new tab)`}
      >
        {l.label}
      </a>
    </React.Fragment>
  ))
}
