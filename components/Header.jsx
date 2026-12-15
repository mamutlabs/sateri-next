'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import LlamarButton from './LlamarButton';

const SateriHeader = () => {
  const router = useRouter();
  const [modalOpen, setModalOpen] = React.useState(false);
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState('idle'); // idle | loading | success | error

  const closeModal = () => {
    setModalOpen(false);
    setTimeout(() => {
      setEmail('');
      setStatus('idle');
    }, 300);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');

    const formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScBSrLX9FZVY-qXpZBTfwQy-RPT6Fid8ccfalDBDT8tsm-mng/formResponse';
    const data = new URLSearchParams();
    data.append('entry.1831887334', 'Suscriptor');
    data.append('entry.1781954484', 'App SATERI');
    data.append('entry.1017502908', email);
    data.append('entry.1669763201', '0000000000');
    data.append('entry.1950213986', 'Servicio General');
    data.append('entry.999810724', 'N/A');
    data.append('entry.367902285', '📱 WAITLIST APP — Suscripción para ser notificado al lanzamiento de la app móvil de SATERI.');

    try {
      await fetch(formUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString(),
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <header style={{
        position: 'sticky', top: 0, zIndex: 50, background: '#fff',
        boxShadow: '0 1px 2px rgba(18,44,38,.06)', width: '100%'
      }}>
        <div className="header-inner" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 24px', maxWidth: 1280, margin: '0 auto'
        }}>
          <div onClick={() => router.push('/')} style={{ display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
            <img src="/assets/icon-512.png" alt="SATERI" style={{ height: 48, width: 48, objectFit: 'contain', borderRadius: 12 }} />
            <span className="header-logo-text" style={{
              fontFamily: '"Playfair Display", serif', fontWeight: 800, fontSize: 22,
              color: '#122c26', letterSpacing: '.05em'
            }}>SATERI</span>
          </div>
          <div className="header-nav" style={{ gap: 28, alignItems: 'center', fontFamily: 'Inter', fontSize: 12, letterSpacing: '.18em', textTransform: 'uppercase' }}>
            <span style={{ color: '#122c26', fontWeight: 700 }}>Santiago, RD</span>
            <span style={{ color: 'rgba(18,44,38,.6)', fontWeight: 500 }}>Servicios Premium</span>
            <span onClick={() => router.push('/blog')} style={{ color: 'rgba(18,44,38,.6)', fontWeight: 500, cursor: 'pointer' }}>Blog</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <LlamarButton ubicacion="encabezado" style={{
            background: '#96f996', color: '#122c26', fontFamily: 'Inter', fontWeight: 700,
            fontSize: 12, padding: '10px 16px', borderRadius: 9999, whiteSpace: 'nowrap'
          }}><span className="header-llamar-texto">Llamar</span></LlamarButton>
          <button onClick={() => setModalOpen(true)} className="header-cta" style={{
            background: '#122c26', color: '#fff', fontFamily: 'Inter', fontWeight: 700,
            fontSize: 12, padding: '10px 18px', borderRadius: 9999, border: 0, cursor: 'pointer', whiteSpace: 'nowrap'
          }}>Descargar App</button>
          </div>
        </div>
      </header>

      {modalOpen && (
        <div
          onClick={closeModal}
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(18,44,38,.55)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#fff', borderRadius: 24, padding: 40, maxWidth: 460, width: '100%',
              boxShadow: '0 25px 50px -12px rgba(0,0,0,.4)', position: 'relative',
              fontFamily: 'Inter',
            }}
          >
            <button
              onClick={closeModal}
              aria-label="Cerrar"
              style={{
                position: 'absolute', top: 16, right: 16, background: 'transparent',
                border: 0, fontSize: 28, color: '#717976', cursor: 'pointer', lineHeight: 1,
              }}
            >×</button>

            {status === 'success' ? (
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>✅</div>
                <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 24, fontWeight: 700, color: '#122c26', margin: '0 0 12px' }}>
                  ¡Quedaste en la lista!
                </h3>
                <p style={{ fontSize: 15, color: '#4A5552', lineHeight: 1.6, margin: '0 0 24px' }}>
                  Te avisaremos a <strong>{email}</strong> en cuanto la app esté lista.
                </p>
                <button
                  onClick={closeModal}
                  style={{
                    background: '#122c26', color: '#fff', fontWeight: 700, fontSize: 13,
                    padding: '12px 28px', borderRadius: 9999, border: 0, cursor: 'pointer',
                  }}
                >Cerrar</button>
              </div>
            ) : (
              <>
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 9999,
                  padding: '5px 12px', marginBottom: 16,
                }}>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: '#15803d' }}>
                    Próximamente
                  </span>
                </div>
                <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 26, fontWeight: 700, color: '#122c26', margin: '0 0 12px', lineHeight: 1.15 }}>
                  La App de SATERI está en camino
                </h3>
                <p style={{ fontSize: 15, color: '#4A5552', lineHeight: 1.6, margin: '0 0 24px' }}>
                  Déjanos tu correo y serás de los primeros en saber cuando podamos lanzarla. Sin spam — solo el aviso del lanzamiento.
                </p>
                <form onSubmit={handleSubmit}>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    autoFocus
                    style={{
                      width: '100%', padding: '14px 16px', fontSize: 15, fontFamily: 'Inter',
                      border: '1px solid #E1E5E3', borderRadius: 12, outline: 'none',
                      color: '#1a1c1c', boxSizing: 'border-box', marginBottom: 12,
                    }}
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    style={{
                      width: '100%', background: status === 'loading' ? '#717976' : '#122c26',
                      color: '#fff', fontWeight: 700, fontSize: 14, padding: '14px',
                      borderRadius: 9999, border: 0, cursor: status === 'loading' ? 'wait' : 'pointer',
                    }}
                  >
                    {status === 'loading' ? 'Enviando…' : 'Avísame al lanzamiento'}
                  </button>
                  {status === 'error' && (
                    <p style={{ fontSize: 13, color: '#dc2626', marginTop: 12, textAlign: 'center' }}>
                      Hubo un problema. Intenta de nuevo.
                    </p>
                  )}
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SateriHeader;
