'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import LlamarButton from './LlamarButton';
import ContactForm from './ContactForm';

export default function HubClient({ hubData, sectorPages }) {
  const router = useRouter();
  // `neutral`: grupos de servicios nuevos (formulario con "Servicio General").
  const neutral = Boolean(hubData.neutral);
  const formProps = neutral
    ? { initialService: hubData.formService, initialDescription: `Servicio: ${hubData.category}. `, subtitle: 'Le contactamos en menos de 30 minutos en horario laboral para coordinar la evaluación gratis.' }
    : { initialService: hubData.category };

  const scrollToForm = () => {
    const isMobile = window.innerWidth <= 768;
    const el = document.getElementById(isMobile ? 'hub-form-mobile' : 'hub-form-desktop');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ position: 'relative', minHeight: '82vh', display: 'flex', alignItems: 'center', background: '#1a3c34', paddingTop: 80, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img src={hubData.imageUrl} alt={hubData.title} decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .2, mixBlendMode: 'overlay' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #122c26, rgba(18,44,38,.95), rgba(18,44,38,.6))' }} />
        </div>
        <div className="seo-hero-grid" style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 1280, margin: '0 auto', padding: '48px 24px' }}>
          <div>
            <button onClick={() => router.push('/')} aria-label="Volver al inicio" style={{ background: 'transparent', border: 0, color: '#a9cfc2', fontFamily: 'Inter', fontSize: 12, letterSpacing: '.18em', textTransform: 'uppercase', cursor: 'pointer', marginBottom: 24, padding: 0 }}>
              ← Volver al inicio
            </button>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,.1)', border: '1px solid rgba(255,255,255,.2)', borderRadius: 9999, padding: '8px 16px', backdropFilter: 'blur(12px)', marginBottom: 32 }}>
              <span className="material-symbols-outlined" style={{ color: '#96f996', fontSize: 14 }}>{hubData.icon}</span>
              <span className="hero-badge-text" style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.18em', textTransform: 'uppercase', color: '#fff' }}>{hubData.category} en Santiago</span>
            </div>
            <h1 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(36px,5vw,68px)', fontWeight: 700, color: '#fff', lineHeight: 1.05, letterSpacing: '-.02em', margin: '0 0 24px' }}>
              {hubData.title}.
            </h1>
            <p style={{ fontWeight: 300, fontSize: 'clamp(16px,1.4vw,21px)', color: '#a9cfc2', lineHeight: 1.55, margin: 0, maxWidth: 520 }}>
              {hubData.heroText}
            </p>
            <button onClick={scrollToForm} className="seo-mobile-cta" style={{ display: 'none', marginTop: 32, background: '#96f996', color: '#122c26', fontFamily: 'Inter', fontWeight: 700, fontSize: 16, padding: '16px 32px', borderRadius: 9999, border: 0, cursor: 'pointer', width: '100%' }}>
              Solicitar servicio ahora →
            </button>
          </div>
          <div id="hub-form-desktop" className="seo-hero-form">
            <ContactForm {...formProps} />
          </div>
        </div>
      </section>

      {/* ── MOBILE FORM ── */}
      <div id="hub-form-mobile" className="seo-mobile-form" style={{ display: 'none', padding: '48px 24px', background: '#f4f7f6' }}>
        <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 28, fontWeight: 700, color: '#122c26', marginBottom: 24, textAlign: 'center' }}>
          Solicite su servicio ahora
        </h2>
        <ContactForm {...formProps} />
      </div>

      {/* ── SERVICES GRID ── */}
      <section style={{ background: '#fff', padding: '80px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#122c26', display: 'block', marginBottom: 12 }}>{hubData.icon}</span>
            <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(28px,3vw,40px)', fontWeight: 700, color: '#122c26', margin: '0 0 12px' }}>
              Nuestros servicios de {hubData.category.toLowerCase()}
            </h2>
            <p style={{ fontFamily: 'Inter', color: '#6b7280', fontSize: 16 }}>
              {neutral ? 'Evaluación gratis, garantía de 90 días y técnicos certificados en toda Santiago de los Caballeros.' : 'Todo lo que necesita en un solo lugar, con garantía y técnicos certificados.'}
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))', gap: 24 }}>
            {hubData.services.map((s, i) => {
              const card = (
              <div style={{ background: '#f4f7f6', borderRadius: 20, padding: 28, border: '1px solid #e5e7eb', height: '100%' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: '#122c26', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                  <span className="material-symbols-outlined" style={{ color: '#96f996', fontSize: 24 }}>{s.icon}</span>
                </div>
                <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 20, fontWeight: 700, color: '#122c26', margin: '0 0 8px' }}>
                  {s.name}
                </h3>
                <p style={{ fontFamily: 'Inter', fontSize: 14, color: '#6b7280', lineHeight: 1.6, margin: 0 }}>
                  {s.desc}
                </p>
                {s.href && (
                  <span style={{ display: 'inline-block', marginTop: 14, fontFamily: 'Inter', fontSize: 14, fontWeight: 700, color: '#122c26' }}>
                    Ver servicio →
                  </span>
                )}
              </div>
              );
              return s.href
                ? <Link key={i} href={s.href} style={{ textDecoration: 'none', display: 'block' }}>{card}</Link>
                : <React.Fragment key={i}>{card}</React.Fragment>;
            })}
          </div>
        </div>
      </section>

      {/* ── CONTENT ── */}
      <section style={{ background: '#f4f7f6', padding: '64px 24px' }}>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          {hubData.content.map((p, i) => (
            <p key={i} style={{ fontFamily: 'Inter', fontSize: 17, color: '#414846', lineHeight: 1.75, marginBottom: 20 }}>
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* ── SECTOR LINKS (internal linking) ── */}
      {sectorPages.length > 0 && (
        <section style={{ background: '#fff', padding: '80px 24px' }}>
          <div style={{ maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 40 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#122c26', display: 'block', marginBottom: 12 }}>location_on</span>
              <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(24px,3vw,36px)', fontWeight: 700, color: '#122c26', margin: '0 0 12px' }}>
                {hubData.category} por sector en Santiago
              </h2>
              <p style={{ fontFamily: 'Inter', color: '#6b7280', fontSize: 15 }}>
                Seleccione su sector para ver servicios específicos de su zona.
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              {sectorPages.map((p) => (
                <Link
                  key={p.slug}
                  href={`/servicio/${p.slug}`}
                  style={{
                    fontFamily: 'Inter', fontSize: 13, fontWeight: 500, color: '#122c26',
                    background: '#f4f7f6', border: '1px solid #e5e7eb', borderRadius: 9999,
                    padding: '10px 20px', textDecoration: 'none', transition: 'all 150ms',
                  }}
                >
                  {p.sector}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── FAQs ── */}
      {hubData.faqs.length > 0 && (
        <section style={{ background: '#f4f7f6', padding: '80px 24px' }}>
          <div style={{ maxWidth: 800, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 48 }}>
              <span className="material-symbols-outlined" style={{ fontSize: 36, color: '#122c26', display: 'block', marginBottom: 12 }}>help</span>
              <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(28px,3vw,40px)', fontWeight: 700, color: '#122c26', margin: '0 0 12px' }}>
                Preguntas frecuentes
              </h2>
              <p style={{ fontFamily: 'Inter', color: '#6b7280', fontSize: 16 }}>
                Sobre {hubData.category.toLowerCase()} en Santiago de los Caballeros.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {hubData.faqs.map((faq, i) => (
                <details key={i} style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #e5e7eb' }}>
                  <summary style={{
                    fontFamily: 'Inter', fontSize: 16, fontWeight: 600, color: '#122c26',
                    padding: '20px 24px', cursor: 'pointer', listStyle: 'none',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  }}>
                    {faq.q}
                    <span className="material-symbols-outlined" style={{ color: '#96f996', fontSize: 24, flexShrink: 0, marginLeft: 16 }}>expand_more</span>
                  </summary>
                  <div style={{ padding: '0 24px 20px', fontFamily: 'Inter', fontSize: 15, color: '#414846', lineHeight: 1.7 }}>
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── BOTTOM CTA ── */}
      <section style={{ background: '#122c26', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 48, color: '#96f996', display: 'block', marginBottom: 16 }}>home_repair_service</span>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(28px,3.5vw,44px)', fontWeight: 700, color: '#fff', margin: '0 0 16px', lineHeight: 1.1 }}>
            ¿Necesita {hubData.category.toLowerCase()} en Santiago?
          </h2>
          <p style={{ fontFamily: 'Inter', color: '#a9cfc2', fontSize: 18, margin: '0 0 40px', lineHeight: 1.6 }}>
            {neutral ? 'Le respondemos en menos de 30 minutos en horario laboral. Evaluación gratis y garantía de 90 días.' : 'Un técnico certificado disponible hoy. Le contactamos en menos de 30 minutos durante horario laboral.'}
          </p>
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button onClick={scrollToForm} style={{ background: '#96f996', color: '#122c26', fontFamily: 'Inter', fontWeight: 700, fontSize: 16, padding: '18px 40px', borderRadius: 9999, border: 0, cursor: 'pointer', boxShadow: '0 4px 24px rgba(150,249,150,.3)' }}>
              Solicitar servicio →
            </button>
            <a href="https://wa.me/18492204375?text=Hola%2C%20necesito%20un%20servicio%20de%20SATERI" target="_blank" rel="noopener noreferrer" style={{ background: '#25D366', color: '#fff', fontFamily: 'Inter', fontWeight: 700, fontSize: 16, padding: '18px 40px', borderRadius: 9999, border: 0, cursor: 'pointer', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
            <LlamarButton ubicacion="cierre_grupo" style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,.4)', fontFamily: 'Inter', fontWeight: 700, fontSize: 16, padding: '18px 40px', borderRadius: 9999 }}>
              Llamar
            </LlamarButton>
          </div>
          <p style={{ fontFamily: 'Inter', color: 'rgba(255,255,255,.4)', fontSize: 13, marginTop: 24 }}>
            Lunes a Viernes 8am–6pm · Sábados 9am–2pm
          </p>
        </div>
      </section>
    </>
  );
}
