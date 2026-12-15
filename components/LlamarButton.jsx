'use client';
import React from 'react';

// Único lugar del sitio con el número para llamadas (confirmado por el dueño
// el 14 dic 2026: (849) 220-4375 recibe llamadas).
export const TELEFONO = '+18492204375';
export const TELEFONO_VISIBLE = '(849) 220-4375';

/**
 * Enlace tel: con registro del clic en Google Analytics.
 * Si gtag no existe o falla, la llamada sigue funcionando: el registro
 * nunca bloquea al cliente.
 */
export default function LlamarButton({ ubicacion, style, className, children }) {
  const onClick = () => {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'phone_click', {
          page_path: window.location.pathname,
          ubicacion,
        });
      }
    } catch {
      // Ver comentario arriba: el registro es opcional.
    }
  };

  return (
    <a
      href={`tel:${TELEFONO}`}
      onClick={onClick}
      aria-label={`Llamar a SATERI al ${TELEFONO_VISIBLE}`}
      className={className}
      style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, ...style }}
    >
      <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: 20 }}>call</span>
      {children}
    </a>
  );
}
