import React from 'react';
import Link from 'next/link';
import { GRUPOS, getServiciosDeGrupo } from '@/lib/servicios-nuevos';

// Enlaces reales (<a href>) a los grupos y servicios nuevos, para que Google
// y los clientes lleguen a ellos desde la portada.
const GRUPOS_PORTADA = ['agua', 'carpinteria', 'pisos'];

export default function NuevosServicios() {
  return (
    <section style={{ background: '#fff', padding: '80px 24px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(28px,3vw,40px)', fontWeight: 700, color: '#122c26', margin: '0 0 12px', textAlign: 'center' }}>
          Más servicios para su casa
        </h2>
        <p style={{ fontFamily: 'Inter', color: '#6b7280', fontSize: 16, margin: '0 0 40px', textAlign: 'center' }}>
          Evaluación gratis en Santiago de los Caballeros.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: 24 }}>
          {GRUPOS_PORTADA.map((key) => {
            const grupo = GRUPOS[key];
            return (
              <div key={key} style={{ background: '#f4f7f6', borderRadius: 20, padding: 28, border: '1px solid #e5e7eb' }}>
                <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: 28, color: '#122c26' }}>{grupo.icon}</span>
                <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 22, fontWeight: 700, margin: '12px 0 16px' }}>
                  <Link href={`/servicios/${grupo.hubSlug}`} style={{ color: '#122c26', textDecoration: 'none' }}>
                    {grupo.category}
                  </Link>
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {getServiciosDeGrupo(key).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/servicio/${s.slug}`} style={{ fontFamily: 'Inter', fontSize: 15, color: '#414846', textDecoration: 'none' }}>
                        {s.nombre} →
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <p style={{ fontFamily: 'Inter', fontSize: 15, textAlign: 'center', margin: '32px 0 0' }}>
          <Link href="/servicio/limpieza-de-casas-y-apartamentos-en-santiago" style={{ color: '#122c26', fontWeight: 600 }}>
            Limpieza de casas y apartamentos →
          </Link>
        </p>
      </div>
    </section>
  );
}
