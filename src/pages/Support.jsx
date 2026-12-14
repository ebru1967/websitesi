import React, { useState, useMemo } from 'react';

const CONTRIBUTION_TYPES = [
  { id: 'video', label: 'VİDEO / KESİT' },
  { id: 'foto', label: 'FOTOĞRAF' },
  { id: 'soylesi', label: 'RÖPORTAJ / SÖYLEŞİ' },
  { id: 'replik', label: 'REPLİK' },
  { id: 'basin', label: 'BASIN KUPÜRÜ' },
  { id: 'diger', label: 'DİĞER' },
];

const CONTACT_EMAIL = 'aytekofc@gmail.com';

function Support() {
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleType = (id) => {
    setSelectedTypes((prev) =>
      prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]
    );
  };

  const mailtoHref = useMemo(() => {
    const typeLabels = CONTRIBUTION_TYPES
      .filter((t) => selectedTypes.includes(t.id))
      .map((t) => t.label)
      .join(', ');

    const subject = typeLabels
      ? `Arşiv Kaydı: ${typeLabels}`
      : 'Arşiv Kayıt Bildirimi';

    const body = [
      typeLabels ? `Kategori: ${typeLabels}` : 'Kategori: Belirtilmedi',
      '',
      note ? `Not: ${note}` : 'Not: ',
      '',
      '--- Dosyaları maile ekleyebilir veya link olarak paylaşabilirsiniz ---',
    ].join('\n');

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [selectedTypes, note]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // Panoya erişilemezse sessizce geç
    }
  };

  return (
    <div className="container animate-fade" style={{ padding: '4rem 0' }}>
      <style>{`
        .contribution-card {
          background: var(--bg-card);
          border: 1px solid rgba(84, 107, 65, 0.2);
          border-left: 4px solid var(--accent-dark);
          border-radius: 4px;
          padding: 3rem;
          max-width: 640px;
          margin: 0 auto;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
          transition: border-color 0.3s ease;
        }

        .support-intro {
          color: var(--text-main);
          opacity: 0.85;
          line-height: 1.7;
          font-size: 0.98rem;
          margin: 0 0 2rem 0;
        }

        .dossier-form {
          text-align: left;
        }

        .dossier-form-label {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          color: var(--accent-dark);
          opacity: 0.75;
          margin-bottom: 0.8rem;
          display: block;
        }

        .type-chip-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          margin-bottom: 2rem;
        }

        .type-chip {
          font-family: var(--font-heading);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.8px;
          padding: 0.5rem 1.1rem;
          border-radius: 4px;
          border: 1px solid rgba(84, 107, 65, 0.3);
          background: transparent;
          color: var(--text-main);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .type-chip:hover {
          border-color: var(--accent-dark);
          color: var(--accent-dark);
        }

        .type-chip.selected {
          background: var(--accent-dark);
          color: var(--bg-main);
          border-color: var(--accent-dark);
        }

        .dossier-note {
          width: 100%;
          min-height: 100px;
          resize: vertical;
          background: var(--bg-main);
          border: 1px solid rgba(84, 107, 65, 0.25);
          border-radius: 4px;
          padding: 0.9rem 1.1rem;
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--text-main);
          outline: none;
          transition: border-color 0.2s ease;
        }

        .dossier-note:focus {
          border-color: var(--accent-dark);
        }

        .dossier-note::placeholder {
          opacity: 0.45;
        }

        .dossier-actions {
          display: flex;
          gap: 0.8rem;
          flex-wrap: wrap;
          margin-top: 2rem;
        }

        .cta-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.85rem 1.8rem;
          border: 1px solid var(--accent-dark);
          color: var(--bg-main);
          background: var(--accent-dark);
          font-family: var(--font-heading);
          font-weight: 700;
          letter-spacing: 1.5px;
          text-decoration: none;
          transition: all 0.25s ease;
          text-transform: uppercase;
          font-size: 0.8rem;
          border-radius: 4px;
          cursor: pointer;
        }

        .cta-btn:hover {
          opacity: 0.88;
        }

        .cta-btn.secondary {
          background: transparent;
          border-color: rgba(84, 107, 65, 0.35);
          color: var(--accent-dark);
        }

        .cta-btn.secondary:hover {
          border-color: var(--accent-dark);
          background: rgba(84, 107, 65, 0.06);
          opacity: 1;
        }

        .copied-toast {
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          color: var(--accent-dark);
          margin-top: 1rem;
        }

        @media (max-width: 600px) {
          .contribution-card {
            padding: 2rem 1.5rem;
          }
          .cta-btn {
            width: 100%;
          }
        }
      `}</style>

      <div className="section-header-editorial" style={{ textAlign: 'center', marginBottom: '3.5rem', paddingTop: '0', marginTop: '-3rem' }}>
        <span className="archive-badge">// ARŞİV KAYIT MASASI</span>
        <h1 className="editorial-title">KAYIT BİLDİRİMİ</h1>
        <p className="editorial-subtitle">Arşivde yer almayan bir görsel, kesit veya röportajı buradan iletebilirsiniz.</p>
      </div>

      <div className="contribution-card">
        <p className="support-intro">
          Elinde siteye eklenmemiş eski bir röportaj, set fotoğrafı, video kesiti veya düzeltilmesi gereken bir bilgi varsa kategorisini seçip doğrudan mail ile gönderebilirsin.
        </p>

        <div className="dossier-form">
          <span className="dossier-form-label">// KAYIT TÜRÜ</span>
          <div className="type-chip-grid">
            {CONTRIBUTION_TYPES.map((type) => (
              <button
                key={type.id}
                type="button"
                className={`type-chip ${selectedTypes.includes(type.id) ? 'selected' : ''}`}
                onClick={() => toggleType(type.id)}
              >
                {type.label}
              </button>
            ))}
          </div>

          <span className="dossier-form-label">// KISA NOT VEYA LİNK (OPSİYONEL)</span>
          <textarea
            className="dossier-note"
            placeholder="Örn. 2019 tiyatro provasından bir fotoğraf / video linki..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={500}
          />
        </div>

        <div className="dossier-actions">
          <a href={mailtoHref} className="cta-btn">
            MAİL İLE GÖNDER ↗
          </a>
          <button type="button" className="cta-btn secondary" onClick={handleCopyEmail}>
            {copied ? 'ADRES KOPYALANDI ✓' : 'MAİL ADRESİNİ KOPYALA'}
          </button>
        </div>

        {copied && <div className="copied-toast">{CONTACT_EMAIL} panoya kopyalandı.</div>}
      </div>
    </div>
  );
}

export default Support;
