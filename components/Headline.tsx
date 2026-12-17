import React from 'react';

/**
 * A headline line is either:
 *   "PLAIN TEXT"
 *   { "text": "ACCENT TEXT", "accent": true }
 *   ["MIXED ", { "text": "ACCENT", "accent": true }]
 */
export type Segment = { text: string; accent?: boolean };
export type Line = string | Segment | (string | Segment)[];

const toSegments = (line: Line): Segment[] => {
  if (typeof line === 'string') return [{ text: line }];
  if (Array.isArray(line)) {
    return line.map(seg => (typeof seg === 'string' ? { text: seg } : seg));
  }
  return [line];
};

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p';

export default function Headline({
  lines,
  as: Tag = 'h2',
  className = '',
}: {
  lines: Line[];
  as?: HeadingTag;
  className?: string;
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <React.Fragment key={i}>
          {i > 0 && <br />}
          {toSegments(line).map((seg, j) =>
            seg.accent ? (
              <span key={j} className="text-primary">
                {seg.text}
              </span>
            ) : (
              <React.Fragment key={j}>{seg.text}</React.Fragment>
            )
          )}
        </React.Fragment>
      ))}
    </Tag>
  );
}
