import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { NavPage, FacebookBrandShowcase, FacebookPost, FacebookReel } from '../types/portfolio.ts';
import { facebookContentBrands } from '../data/facebookContentData.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { VideoRow } from '../components/common/VideoRow.tsx';

interface ContentFacebookPageProps {
  onNavigate: (page: NavPage) => void;
}

export const ContentFacebookPage: React.FC<ContentFacebookPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [selectedReel, setSelectedReel] = useState<FacebookReel | null>(null);

  return (
    <div className="content-facebook-page" style={{ paddingTop: '95px', minHeight: '100vh', position: 'relative' }}>
      {/* 1. HERO BANNER (Gọn gàng, giảm khoảng trống, không badge/mô tả thừa) */}
      <section 
        style={{
          padding: '24px 20px 22px',
          background: 'linear-gradient(180deg, rgba(255, 240, 244, 0.7) 0%, rgba(242, 248, 240, 0.45) 100%)',
          borderBottom: '1.5px solid var(--border-pink)',
          position: 'relative'
        }}
      >
        <div style={{ maxWidth: '1240px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          {/* Breadcrumb */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.84rem', marginBottom: '10px' }}>
            <button 
              onClick={() => onNavigate('home')}
              style={{ background: 'none', border: 'none', color: 'var(--matcha-leaf)', cursor: 'pointer', fontWeight: 600 }}
            >
              {t('Trang Chủ')}
            </button>
            <span style={{ color: 'var(--pink-deep)' }}>›</span>
            <span style={{ color: 'var(--pink-deep)', fontWeight: 800 }}>{t('Content Facebook')}</span>
          </div>

          <h1 
            className="font-serif" 
            style={{ 
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', 
              fontWeight: 800, 
              color: 'var(--text-dark)',
              lineHeight: 1.25,
              margin: 0
            }}
          >
            {t('Sáng Tạo')} <span style={{ color: 'var(--pink-deep)', fontStyle: 'italic' }}>{t('Content Facebook')}</span> {t('Thực Chiến')}
          </h1>
        </div>
      </section>

      {/* 2. BRANDS SHOWCASE SECTION */}
      <section style={{ padding: '34px 20px 60px', backgroundColor: '#FFFFFF' }}>
        <div style={{ maxWidth: '1020px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {facebookContentBrands.map((brand) => (
            <BrandSection 
              key={brand.id}
              brand={brand}
              onSelectReel={(r) => setSelectedReel(r)}
            />
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE FACEBOOK VIDEO MODAL */}
      {selectedReel && createPortal(
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setSelectedReel(null)}
        >
          <div 
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 'max(260px, min(440px, calc((100vh - 290px) * 9 / 16 + 32px)))',
              maxHeight: 'calc(100vh - 32px)',
              overflowY: 'auto',
              backgroundColor: '#1E2024',
              borderRadius: '24px',
              padding: '16px',
              boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
              border: '1.5px solid rgba(255,255,255,0.15)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '1.1rem' }}>🎬</span>
                <span style={{ color: '#FFFFFF', fontSize: '0.88rem', fontWeight: 800 }}>
                  Facebook Reel Viewer
                </span>
              </div>
              <button
                onClick={() => setSelectedReel(null)}
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  border: 'none',
                  color: '#FFFFFF',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                ✕
              </button>
            </div>

            {/* Facebook Video Iframe Player */}
            <div 
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '9 / 16',
                borderRadius: '16px',
                overflow: 'hidden',
                backgroundColor: '#000000'
              }}
            >
              <iframe
                src={`https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(selectedReel.url)}&show_text=false&width=360`}
                width="100%"
                height="100%"
                style={{ border: 'none', overflow: 'hidden' }}
                scrolling="no"
                frameBorder="0"
                allowFullScreen={true}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                title={selectedReel.title}
              />
            </div>

            {/* Video Caption & External Link */}
            <div style={{ padding: '4px 6px' }}>
              <h4 style={{ color: '#FFFFFF', fontSize: '0.88rem', fontWeight: 700, margin: '0 0 6px', lineHeight: 1.4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {selectedReel.title}
              </h4>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.78rem', margin: '0 0 12px', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {selectedReel.description}
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <a
                  href={selectedReel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    background: '#1877F2',
                    color: '#FFFFFF',
                    textDecoration: 'none',
                    padding: '9px 16px',
                    borderRadius: '999px',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <span>Mở xem trên Facebook</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

// ============================================================================
// BRAND SECTION COMPONENT
// ============================================================================
interface BrandSectionProps {
  brand: FacebookBrandShowcase;
  onSelectReel: (reel: FacebookReel) => void;
}

const BrandSection: React.FC<BrandSectionProps> = ({ brand, onSelectReel }) => {
  const { t } = useLanguage();
  const isPink = brand.colorScheme === 'pink';

  return (
    <article 
      id={brand.id}
    >
      {/* Brand Header */}
      <div 
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '12px'
        }}
      >
        {/* Brand Circular Logo */}
        <div 
          style={{
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid rgba(0,0,0,0.06)',
            boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
            flexShrink: 0,
            backgroundColor: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2px'
          }}
        >
          <img 
            src={brand.logo} 
            alt={brand.name}
            style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }}
          />
        </div>

        {/* Brand Info */}
        <div style={{ flex: 1, minWidth: '240px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span 
              style={{
                fontSize: '0.74rem',
                fontWeight: 800,
                color: isPink ? 'var(--pink-deep)' : 'var(--matcha-deep)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}
            >
              {brand.category}
            </span>
          </div>
          <h2 
            className="font-serif"
            style={{
              fontSize: 'clamp(1.4rem, 2.2vw, 1.75rem)',
              fontWeight: 800,
              color: 'var(--text-dark)',
              lineHeight: 1.2,
              margin: 0
            }}
          >
            {brand.name}
          </h2>
        </div>
      </div>

      {/* Vai trò của Tali (Trình bày to rõ, sạch sẽ dạng text liên kết, không bọc ô) */}
      <div style={{ fontSize: '0.92rem', lineHeight: 1.5, marginBottom: '10px' }}>
        <span style={{ fontWeight: 800, color: 'var(--text-dark)', marginRight: '6px' }}>
          {t('Vai trò của Tali:')}
        </span>
        <span style={{ color: 'var(--text-dark)', fontWeight: 500 }}>
          {brand.roles.map(r => t(r)).join(' • ')}
        </span>
      </div>

      {/* Định hướng nội dung (Chỉ hiển thị khi có chiến lược) */}
      {brand.strategy && brand.strategy.trim() !== '' && (
        <div 
          style={{
            borderLeft: `3.5px solid ${isPink ? 'var(--pink-primary)' : 'var(--matcha-primary)'}`,
            paddingLeft: '14px',
            marginBottom: '16px'
          }}
        >
          <div 
            style={{
              fontSize: '0.76rem',
              fontWeight: 800,
              color: isPink ? 'var(--pink-deep)' : 'var(--matcha-leaf)',
              marginBottom: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.6px'
            }}
          >
            {t('Định hướng hình ảnh & Chiến lược nội dung')}
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-dark)', lineHeight: 1.55, margin: 0 }}>
            {t(brand.strategy)}
          </p>
        </div>
      )}

      {/* Video và bài viết gộp chung một dòng, kéo ngang để xem tiếp */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
        <span style={{ fontSize: '1.05rem' }}>🎬</span>
        <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>
          {t(brand.posts.length > 0 ? 'Video Reels & Bài viết Fanpage' : 'Video Reels')}
        </h3>
      </div>
      <VideoRow>
        {brand.reels.map((reel) => (
          <FacebookReelCard key={reel.id} reel={reel} onSelect={() => onSelectReel(reel)} />
        ))}
        {brand.posts.map((post) => (
          <FacebookPostCard key={post.id} post={post} />
        ))}
      </VideoRow>
    </article>
  );
};

// ============================================================================
// THẺ VIDEO VÀ BÀI VIẾT (phẳng, không khung; kiểu dáng nằm trong VideoRow)
// ============================================================================
const FacebookReelCard: React.FC<{ reel: FacebookReel; onSelect: () => void }> = ({ reel, onSelect }) => (
  <div className="media-card">
    <div
      className="media-thumb"
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={reel.title}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <img src={reel.thumbnail} alt={reel.title} draggable={false} />
      <div className="media-play" style={{ backgroundColor: 'rgba(24, 119, 242, 0.92)' }}>▶</div>
    </div>
    <h4 className="media-title" title={reel.title}>{reel.title}</h4>
    <div className="media-meta">
      <button type="button" onClick={onSelect}>Xem video</button>
      <a href={reel.url} target="_blank" rel="noopener noreferrer">Facebook ↗</a>
    </div>
  </div>
);

const FacebookPostCard: React.FC<{ post: FacebookPost }> = ({ post }) => (
  <div className="media-card" style={{ '--media-ratio': post.imageRatio ?? 0.75 } as React.CSSProperties}>
    <a className="media-thumb" href={post.url} target="_blank" rel="noopener noreferrer">
      <img src={post.image} alt={post.title} draggable={false} />
    </a>
    <h4 className="media-title" title={post.title}>{post.title}</h4>
    <div className="media-meta">
      <a href={post.url} target="_blank" rel="noopener noreferrer">Xem bài viết ↗</a>
    </div>
  </div>
);
