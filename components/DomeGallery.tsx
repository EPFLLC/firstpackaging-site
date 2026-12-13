"use client";
import React, { useMemo } from 'react';
// @ts-ignore
import ReactBitsDome from './ReactBitsDome';

const clients = [
  "Nestlé", "PepsiCo", "Danone", "P&G", "Coca-Cola",
  "Unilever", "Mondelez", "L'Oréal", "Kraft Heinz", "Colgate"
];

export default function DomeGallery() {
  const images = useMemo(() => {
    return clients.map(client => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <rect width="600" height="400" fill="#FFFFFF"/>
        <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="72" fill="#050505">${client}</text>
      </svg>`;
      const base64 = typeof window !== 'undefined'
        ? window.btoa(unescape(encodeURIComponent(svg)))
        : Buffer.from(svg).toString('base64');
      return { src: `data:image/svg+xml;base64,${base64}`, alt: `${client} Logo` };
    });
  }, []);

  return (
    <section
      id="clients"
      style={{
        padding: '120px 0 0 0',
        borderTop: '1px solid var(--light-gray)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        background: 'var(--bg-color)',
      }}
    >
      {/* Heading row */}
      <div style={{
        width: '100%',
        maxWidth: '1400px',
        padding: '0 48px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: '64px',
      }}>
        <div>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '12px',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            marginBottom: '16px',
            color: '#888',
          }}>OUR CLIENTS</p>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(56px, 7vw, 96px)',
            lineHeight: '0.95',
            textTransform: 'uppercase',
            color: 'var(--black)',
          }}>
            TRUSTED BY<br />LEADING{' '}
            <span style={{ color: 'var(--primary-blue)' }}>BRANDS.</span>
          </h2>
        </div>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '15px',
          color: '#666',
          maxWidth: '280px',
          lineHeight: '1.6',
          textAlign: 'right',
          paddingBottom: '8px',
        }}>
          Drag to explore the brands<br />that trust First Packaging.
        </p>
      </div>

      {/* Dome — full-width, tall, oval clip */}
      <div style={{
        width: '100%',
        height: '600px',
        position: 'relative',
        /* clip the dome shape from the bottom */
        clipPath: 'ellipse(54% 100% at 50% 100%)',
        background: 'var(--secondary-dark)',
      }}>
        <ReactBitsDome
          images={images}
          overlayBlurColor="#071923"
          grayscale={true}
          imageBorderRadius="6px"
          openedImageBorderRadius="12px"
          fit={0.55}
          minRadius={500}
          dragSensitivity={18}
          dragDampening={2}
        />
      </div>
    </section>
  );
}
