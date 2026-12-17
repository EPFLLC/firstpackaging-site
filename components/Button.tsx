import React from 'react';

export type ButtonLink = { label: string; href: string; variant: string };

const classFor = (variant: string) =>
  variant === 'primary'
    ? 'btn-primary'
    : variant === 'secondary-white'
      ? 'btn-secondary btn-secondary--white'
      : 'btn-secondary';

export default function Button({
  button,
  className = '',
}: {
  button: ButtonLink;
  className?: string;
}) {
  return (
    <a href={button.href} className={`${classFor(button.variant)} ${className}`.trim()}>
      {button.label}
    </a>
  );
}
