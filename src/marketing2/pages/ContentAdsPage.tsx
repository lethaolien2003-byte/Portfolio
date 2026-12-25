import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { NavPage } from '../types/portfolio.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { adsCampaigns } from '../data/adsCampaignsData.ts';

interface ContentAdsPageProps {
  onNavigate: (page: NavPage) => void;
}

export const ContentAdsPage: React.FC<ContentAdsPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<{ url: string; title: string } | null>(null);

  return (
    <div className="content-ads-page" style={{ paddingTop: '80px', minHeight: '100vh', background: '#FAFBFC' }}>
      {/* 1. HERO BANNER - GỌN GÀNG, LIỀN MẠCH, KHÔNG CHIA Ô RỐI RẮM */}
      <section style={{ maxWidth: '1120px', margin: '0 auto', padding: '36px 20px 24px', textAlign: 'center' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.84rem', marginBottom: '12px' }}>
          <button 
            onClick={() => onNavigate('home')}
            style={{ background: 'none', border: 'none', color: 'var(--matcha-leaf)', cursor: 'pointer', fontWeight: 600 }}
          >
            {t('Trang Chủ')}
          </button>
          <span style={{ color: 'var(--pink-deep)' }}>›</span>
          <span style={{ color: 'var(--pink-deep)', fontWeight: 800 }}>{t('Content chạy Ads')}</span>
        </div>

        <h1 
          className="font-serif" 
          style={{ 
            fontSize: 'clamp(2rem, 3.8vw, 3rem)', 
            fontWeight: 800, 
            color: 'var(--text-dark)',
            lineHeight: 1.25,
            margin: 0
          }}
        >
          {t('Một Campaign Ads Thành Công Đến Từ 2 Yếu Tố')}
        </h1>
      </section>

      {/* 2. KHU VỰC 70% - CONTENT */}
      <section style={{ maxWidth: '1120px', margin: '0 auto', padding: '16px 20px 12px' }}>
        {/* Header section 70% */}
        <div style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '1.3rem', color: 'var(--pink-deep)' }}>🎀</span>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--pink-deep)', margin: 0 }}>
              {t('70% - CONTENT')}
            </h2>
          </div>
          <p style={{ fontSize: '0.98rem', color: 'var(--text-dark)', lineHeight: 1.6, margin: '0 0 6px' }}>
            {t('Content cần đánh trúng insight của khách hàng mục tiêu, đủ thu hút để họ dừng lại và quan trọng hơn là thúc đẩy họ ra quyết định.')}
          </p>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-medium)', margin: 0 }}>
            {t('Vai trò của Tali: Nghiên cứu content Ads của đối thủ • Phân tích hành vi & insight khách hàng • Tìm angle • Viết kịch bản và caption quảng cáo.')}
          </p>
        </div>

      </section>

      {/* 3. KHU VỰC 30% - ADS SETUP & OPTIMIZATION */}
      <section style={{ maxWidth: '1120px', margin: '0 auto', padding: '16px 20px 60px' }}>
        {/* Header section 30% */}
        <div style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '1.3rem', color: 'var(--matcha-deep)' }}>⚡</span>
            <h2 style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--matcha-deep)', margin: 0 }}>
              {t('30% - ADS SETUP & OPTIMIZATION')}
            </h2>
          </div>
          <p style={{ fontSize: '0.98rem', color: 'var(--text-dark)', lineHeight: 1.6, margin: '0 0 6px' }}>
            {t('Một content tốt vẫn cần được đưa đến đúng người, đúng nơi với ngân sách phù hợp. Việc setup và tối ưu Ads giúp content tiếp cận đúng tệp khách hàng và tạo ra kết quả với chi phí hợp lý.')}
          </p>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-medium)', margin: 0 }}>
            {t('Vai trò của Tali: Xác định hướng target • Setup campaign • Phân bổ ngân sách • Theo dõi chỉ số và tối ưu dựa trên kết quả thực tế.')}
          </p>
        </div>

        {/* 4 camp tiêu biểu: content + chỉ số + nhận xét, không đóng khung */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-dark)', margin: '0 0 4px' }}>
            {t('4 Campaign Tiêu Biểu')}
          </h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-medium)', margin: 0 }}>
            {t('Số liệu từ Ads Manager, 01/05/2026 - 24/12/2026.')}
          </p>
        </div>

        <div className="ads-camps">
          {adsCampaigns.map((camp) => (
            <article key={camp.id} className="ads-camp">
              <img
                className="ads-camp-img"
                src={camp.image}
                alt={t(camp.name)}
                onClick={() => setSelectedImage({ url: camp.image, title: t(camp.name) })}
              />
              <div className="ads-camp-head">
                <span className="ads-camp-goal">{t(camp.goal)}</span>
                <h4 className="ads-camp-name">{t(camp.name)}</h4>
                <p className="ads-camp-content">
                  <strong>{camp.brand}:</strong> {t(camp.content)}{' '}
                  {camp.url && (
                    <a href={camp.url} target="_blank" rel="noopener noreferrer">{t('Xem bài')} ↗</a>
                  )}
                </p>
              </div>
              <div className="ads-camp-body">
                <dl className="ads-camp-metrics">
                  {camp.metrics.map((m, i) => (
                    <div key={m.label}>
                      <dt>{t(m.label)}</dt>
                      <dd className={i < 2 ? 'main' : undefined}>{m.value}</dd>
                    </div>
                  ))}
                </dl>
                {camp.notes.map((note) => (
                  <p key={note.label} className="ads-camp-comment">
                    <strong>{t(note.label)}:</strong> {t(note.text)}
                  </p>
                ))}
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* LIGHTBOX MODAL */}
      {selectedImage && createPortal(
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(8px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div 
            style={{
              position: 'relative',
              maxWidth: '94vw',
              maxHeight: '94vh',
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
              overflow: 'hidden'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>
                {selectedImage.title}
              </h3>
              <button
                onClick={() => setSelectedImage(null)}
                style={{
                  background: '#F0F2F5',
                  border: 'none',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: '1rem'
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ overflow: 'auto', maxHeight: 'calc(94vh - 70px)' }}>
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>
        </div>,
        document.body
      )}

      <style>{`
        .ads-camps { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 36px; margin-bottom: 44px; }
        .ads-camp {
          display: grid;
          grid-template-columns: 180px minmax(0, 1fr);
          grid-template-areas: "img head" "img body";
          grid-template-rows: auto 1fr;
          column-gap: 20px;
          row-gap: 12px;
        }
        .ads-camp-img { grid-area: img; width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 14px; cursor: pointer; display: block; }
        .ads-camp-head { grid-area: head; }
        .ads-camp-body { grid-area: body; }
        .ads-camp-goal { font-size: 0.78rem; font-weight: 700; color: var(--pink-deep); }
        .ads-camp-name { font-size: 1.1rem; font-weight: 800; color: var(--text-dark); margin: 2px 0 6px; line-height: 1.3; }
        .ads-camp-content { font-size: 0.86rem; line-height: 1.55; color: var(--text-medium); margin: 0; }
        .ads-camp-content a { color: #1877F2; font-weight: 700; text-decoration: none; white-space: nowrap; }
        .ads-camp-metrics { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px 10px; margin: 0 0 12px; }
        .ads-camp-metrics dt { font-size: 0.72rem; color: var(--text-medium); line-height: 1.35; }
        .ads-camp-metrics dd { margin: 0; font-size: 1rem; font-weight: 800; color: var(--text-dark); line-height: 1.3; }
        .ads-camp-metrics dd.main { color: var(--pink-deep); }
        .ads-camp-comment { font-size: 0.86rem; line-height: 1.6; color: var(--text-dark); margin: 0 0 6px; }
        @media (max-width: 1000px) {
          .ads-camps { grid-template-columns: minmax(0, 1fr); }
        }
        @media (max-width: 768px) {
          .ads-camps { gap: 32px; }
          .ads-camp {
            grid-template-columns: 118px minmax(0, 1fr);
            grid-template-areas: "img head" "body body";
            grid-template-rows: auto auto;
            column-gap: 14px;
          }
        }
      `}</style>
    </div>
  );
};
