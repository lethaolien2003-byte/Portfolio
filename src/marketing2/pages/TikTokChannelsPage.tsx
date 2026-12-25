import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { NavPage } from '../types/portfolio.ts';
import { tiktokChannelsData, videoCollections, TikTokChannel, TikTokVideoItem, VideoCollection } from '../data/tiktokChannelsData.ts';
import { VideoRow } from '../components/common/VideoRow.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';

interface TikTokChannelsPageProps {
  onNavigate: (page: NavPage) => void;
}

export const TikTokChannelsPage: React.FC<TikTokChannelsPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [activeChannelId, setActiveChannelId] = useState<string>('all');
  const [selectedVideo, setSelectedVideo] = useState<TikTokVideoItem | null>(null);

  const filteredChannels = activeChannelId === 'all' 
    ? tiktokChannelsData 
    : tiktokChannelsData.filter(c => c.id === activeChannelId);
  const filteredCollections = activeChannelId === 'all'
    ? videoCollections
    : videoCollections.filter(c => c.id === activeChannelId);

  // Close video modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedVideo(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="tiktok-channels-page" style={{ minHeight: '100vh', paddingTop: '95px', paddingBottom: '70px' }}>
      {/* 1. HERO HEADER */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px 28px', textAlign: 'center' }}>
        <h1 
          className="font-serif tiktok-hero-title" 
          style={{ 
            fontSize: 'clamp(2.4rem, 4.8vw, 3.8rem)', 
            fontWeight: 800, 
            color: 'var(--text-dark)', 
            lineHeight: 1.15,
            marginBottom: '20px' 
          }}
        >
          {t('Xây Kênh TikTok Từ Số 0')}
        </h1>

        {/* Quick Filter Channel Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveChannelId('all')}
            style={{
              padding: '7px 18px',
              borderRadius: '999px',
              fontSize: '0.84rem',
              fontWeight: 700,
              cursor: 'pointer',
              border: activeChannelId === 'all' ? '1.5px solid var(--matcha-deep)' : '1px solid rgba(85, 122, 70, 0.2)',
              background: activeChannelId === 'all' ? 'var(--matcha-deep)' : '#FFFFFF',
              color: activeChannelId === 'all' ? '#FFFFFF' : 'var(--text-dark)',
              transition: 'all 0.2s ease',
              boxShadow: activeChannelId === 'all' ? '0 4px 12px rgba(85, 122, 70, 0.25)' : 'none'
            }}
          >
            {t('Tất cả')}
          </button>
          {[...tiktokChannelsData, ...videoCollections].map((channel) => (
            <button
              key={channel.id}
              onClick={() => setActiveChannelId(channel.id)}
              style={{
                padding: '7px 18px',
                borderRadius: '999px',
                fontSize: '0.84rem',
                fontWeight: 700,
                cursor: 'pointer',
                border: activeChannelId === channel.id ? '1.5px solid var(--pink-primary)' : '1px solid rgba(255, 117, 151, 0.3)',
                background: activeChannelId === channel.id ? 'var(--pink-soft)' : '#FFFFFF',
                color: activeChannelId === channel.id ? 'var(--pink-deep)' : 'var(--text-dark)',
                transition: 'all 0.2s ease',
                boxShadow: activeChannelId === channel.id ? '0 4px 12px rgba(255, 117, 151, 0.2)' : 'none'
              }}
            >
              {t(channel.name)}
            </button>
          ))}
        </div>
      </section>

      {/* 2. CHANNELS LIST */}
      <div style={{ backgroundColor: '#FFFFFF', padding: '36px 20px 48px' }}>
      <div style={{ maxWidth: '1020px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {filteredChannels.map(channel => (
          <ChannelCard 
            key={channel.id} 
            channel={channel} 
            onPlayVideo={(video) => setSelectedVideo(video)}
          />
        ))}
        {filteredCollections.map(collection => (
          <VideoCollectionCard
            key={collection.id}
            collection={collection}
            onPlayVideo={(video) => setSelectedVideo(video)}
          />
        ))}
      </div>
      </div>

      {/* 3. BOTTOM CTA / NAVIGATION */}
      {onNavigate && (
        <div style={{ maxWidth: '820px', margin: '60px auto 0', textAlign: 'center', padding: '36px 24px', background: 'var(--matcha-soft)', borderRadius: '24px', border: '1.5px solid var(--border-matcha)', boxShadow: '0 10px 30px rgba(85, 122, 70, 0.08)' }}>
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', color: 'var(--matcha-deep)', marginBottom: '8px' }}>
            {t('Khám phá thêm các sản phẩm & dự án khác')}
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-medium)', marginBottom: '22px' }}>
            {t('Xem các video ngắn đa nền tảng (Reels/Shorts), video UGC hoặc các kế hoạch Marketing toàn diện.')}
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => onNavigate('home')}
              className="tag-btn"
              style={{ padding: '9px 24px', fontSize: '0.88rem' }}
            >
              {t('← Về Trang Chủ')}
            </button>
            <button
              onClick={() => onNavigate('video-reels')}
              className="tag-btn-pink active"
              style={{ padding: '9px 24px', fontSize: '0.88rem' }}
            >
              {t('Xem Video Reels →')}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 880px) {
          .channel-header-grid {
            display: flex !important;
            flex-direction: column !important;
            gap: 16px !important;
          }
          .channel-header-grid > div {
            width: 100% !important;
          }
        }
        @media (max-width: 768px) {
          .tiktok-hero-title {
            font-size: clamp(1.22rem, 5.2vw, 1.7rem) !important;
            white-space: nowrap !important;
            line-height: 1.25 !important;
            margin-bottom: 14px !important;
          }
        }
      `}</style>

      {/* 4. VIDEO PLAYER MODAL (XEM VIDEO TRỰC TIẾP TRÊN PORTFOLIO) */}
      {selectedVideo && createPortal(
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(0, 0, 0, 0.88)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
          }}
          onClick={() => setSelectedVideo(null)}
        >
          <div 
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '430px',
              height: '88vh',
              maxHeight: '760px',
              backgroundColor: '#0F1012',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6), 0 0 0 1.5px rgba(255, 255, 255, 0.15)',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div 
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 18px',
                background: '#16181D',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                <span style={{ fontSize: '1.1rem' }}>🎬</span>
                <span 
                  style={{ 
                    fontSize: '0.86rem', 
                    fontWeight: 700, 
                    whiteSpace: 'nowrap', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis' 
                  }}
                  title={selectedVideo.title}
                >
                  {selectedVideo.title}
                </span>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                style={{
                  background: 'rgba(255, 255, 255, 0.15)',
                  border: 'none',
                  color: '#FFFFFF',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  fontSize: '1rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'background 0.2s',
                  flexShrink: 0,
                  marginLeft: '10px'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = '#FE2C55')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)')}
                title="Đóng video (hoặc bấm Esc)"
              >
                ✕
              </button>
            </div>

            {/* Video Player Embedded via TikTok Player API */}
            <div style={{ flex: 1, position: 'relative', width: '100%', height: '100%', backgroundColor: '#000000' }}>
              {selectedVideo.videoSrc ? (
                <video
                  src={selectedVideo.videoSrc}
                  poster={selectedVideo.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain' }}
                />
              ) : (
              <iframe
                src={`https://www.tiktok.com/player/v1/${selectedVideo.id}?autoplay=1`}
                style={{
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  display: 'block'
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                title={selectedVideo.title}
              />
              )}
            </div>

            {/* Modal Bottom Stats Footer */}
            {selectedVideo.views && (
            <div 
              style={{
                padding: '12px 18px',
                background: '#16181D',
                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.82rem',
                color: '#FFFFFF',
                fontWeight: 700
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span>👁️</span> {selectedVideo.views}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FE2C55' }}>
                <span>❤️</span> {selectedVideo.likes}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#A0A0A0' }}>
                <span>💬</span> {selectedVideo.comments}
              </span>
              {selectedVideo.url && (
                <a href={selectedVideo.url} target="_blank" rel="noopener noreferrer" style={{ color: '#FFFFFF', whiteSpace: 'nowrap' }}>
                  TikTok ↗
                </a>
              )}
            </div>
            )}
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

// ============================================================================
// SINGLE CHANNEL SHOWCASE COMPONENT
// ============================================================================
interface ChannelCardProps {
  channel: TikTokChannel;
  onPlayVideo: (video: TikTokVideoItem) => void;
}

const ChannelCard: React.FC<ChannelCardProps> = ({ channel, onPlayVideo }) => {
  const { t } = useLanguage();
  const isPink = channel.colorScheme === 'pink';

  return (
    <article 
      id={channel.id}
    >
      {/* Top Split: Phone Mockup on Left + Strategy / Role Information on Right */}
      <div 
        style={{
          display: 'grid',
          gridTemplateColumns: '184px minmax(0, 1fr)',
          gap: '28px',
          alignItems: 'center',
          marginBottom: '16px'
        }}
        className="channel-header-grid"
      >
        {/* LEFT COLUMN: Smartphone Mockup showing TikTok Channel Screen (Kích thước vừa vặn, cân đối) */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <PhoneMockup channel={channel} />
        </div>

        {/* RIGHT COLUMN: Strategy, Role, Timeframe & Metrics (Trình bày to rõ, cân đối với ảnh) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Header Row: Channel Name + Timeframe */}
          <div>
            <div 
              style={{ 
                fontSize: '0.8rem', 
                fontWeight: 800, 
                letterSpacing: '0.8px',
                color: isPink ? 'var(--pink-deep)' : 'var(--matcha-deep)',
                textTransform: 'uppercase',
                marginBottom: '4px'
              }}
            >
              TIKTOK CASE STUDY
            </div>
            <h2 
              style={{ 
                fontSize: 'clamp(1.5rem, 2.4vw, 1.9rem)', 
                fontWeight: 800, 
                color: 'var(--text-dark)', 
                fontFamily: 'var(--font-serif)',
                lineHeight: 1.25,
                margin: 0
              }}
            >
              {channel.name}
            </h2>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: '2px' }}>
              {t('Thời gian triển khai:')} <span style={{ color: 'var(--text-dark)', fontWeight: 700 }}>{t(channel.timeframe)}</span>
            </div>
          </div>

          {/* Vai trò của Tali (Trình bày to rõ, tự nhiên dạng text liên kết) */}
          <div style={{ fontSize: '0.92rem', lineHeight: 1.5 }}>
            <span style={{ fontWeight: 800, color: 'var(--text-dark)', marginRight: '8px' }}>
              {t('Vai trò của Tali:')}
            </span>
            <span style={{ color: 'var(--text-dark)', fontWeight: 500 }}>
              {channel.roles.map(r => t(r)).join(' • ')}
            </span>
          </div>

          {/* Định hướng nội dung & chiến lược (Dạng trích dẫn thanh lịch) */}
          <div 
            style={{ 
              borderLeft: `4px solid ${isPink ? 'var(--pink-primary)' : 'var(--matcha-primary)'}`, 
              paddingLeft: '14px'
            }}
          >
            <div 
              style={{ 
                fontSize: '0.76rem', 
                fontWeight: 800, 
                color: isPink ? 'var(--pink-deep)' : 'var(--matcha-leaf)', 
                marginBottom: '3px', 
                textTransform: 'uppercase', 
                letterSpacing: '0.6px' 
              }}
            >
              {t('Định hướng nội dung & Chiến lược triển khai')}
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-dark)', lineHeight: 1.55, margin: 0 }}>
              {t(channel.strategy)}
            </p>
          </div>

          {/* Kết quả đạt được (To, nổi bật) */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap' }}>
            <span 
              style={{ 
                fontSize: '0.8rem', 
                fontWeight: 800, 
                color: 'var(--text-muted)', 
                textTransform: 'uppercase', 
                letterSpacing: '0.6px' 
              }}
            >
              {t('Kết quả đạt được:')}
            </span>
            <span 
              style={{ 
                fontSize: '1.1rem', 
                fontWeight: 800, 
                color: isPink ? 'var(--pink-deep)' : 'var(--matcha-deep)',
                lineHeight: 1.3
              }}
            >
              {t(channel.highlightMetric)}
            </span>
          </div>
        </div>
      </div>

      {/* Một dòng video: gộp các nhóm của kênh, kéo ngang để xem tiếp */}
      <VideoSection
        title={channel.groups.map(g => t(g.groupName)).join(' & ')}
        videos={channel.groups.flatMap(g => g.videos)}
        onPlayVideo={onPlayVideo}
      />
    </article>
  );
};

// ============================================================================
// DÒNG VIDEO KÉO NGANG + MỤC CHỈ CÓ VIDEO
// ============================================================================
const VideoSection: React.FC<{
  title: string;
  videos: TikTokVideoItem[];
  onPlayVideo: (video: TikTokVideoItem) => void;
}> = ({ title, videos, onPlayVideo }) => (
  <div>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
      <span style={{ fontSize: '1.05rem' }}>🎬</span>
      <h3 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--text-dark)', margin: 0 }}>{title}</h3>
    </div>
    <VideoRow>
      {videos.map((vid) => (
        <VideoProductCard key={vid.id} video={vid} onPlay={() => onPlayVideo(vid)} />
      ))}
    </VideoRow>
  </div>
);

const VideoCollectionCard: React.FC<{
  collection: VideoCollection;
  onPlayVideo: (video: TikTokVideoItem) => void;
}> = ({ collection, onPlayVideo }) => {
  const { t } = useLanguage();
  return (
    <article
      id={collection.id}
    >
      <VideoSection title={t(collection.name)} videos={collection.videos} onPlayVideo={onPlayVideo} />
    </article>
  );
};

// ============================================================================
// SMARTPHONE MOCKUP COMPONENT (TIKTOK PROFILE SCREEN)
// ============================================================================
interface PhoneMockupProps {
  channel: TikTokChannel;
}

const PhoneMockup: React.FC<PhoneMockupProps> = ({ channel }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
      {/* Smartphone Frame with Real Screenshot (Kích thước tinh gọn, thanh thoát) */}
      <div
        style={{
          width: '172px',
          height: '344px',
          backgroundColor: '#1E2024',
          borderRadius: '31px',
          padding: '7px',
          boxShadow: '0 10px 22px -8px rgba(0, 0, 0, 0.32), 0 0 0 2px #3A3D46, 0 0 0 4px #18191D',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Dynamic Island / Notch */}
        <div 
          style={{
            width: '57px',
            height: '13px',
            backgroundColor: '#000000',
            borderRadius: '10px',
            position: 'absolute',
            top: '11px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 30,
            boxShadow: '0 2px 6px rgba(0,0,0,0.5)'
          }}
        />

        {/* Real Screenshot from D:\AI\ẢNH\KÊNH */}
        <div 
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '25px',
            overflow: 'hidden',
            backgroundColor: '#000000',
            position: 'relative'
          }}
        >
          <img 
            src={channel.channelScreenshot} 
            alt={`Ảnh màn hình kênh TikTok ${channel.name}`}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              display: 'block'
            }}
          />
        </div>
      </div>

      {/* DUY NHẤT 1 NÚT XEM KÊNH TIKTOK */}
      <a 
        href={channel.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'linear-gradient(135deg, #111111 0%, #2A2A2A 100%)',
          color: '#FFFFFF',
          fontSize: '0.72rem',
          fontWeight: 700,
          padding: '6px 13px',
          whiteSpace: 'nowrap',
          borderRadius: '999px',
          textDecoration: 'none',
          boxShadow: '0 4px 14px rgba(0,0,0,0.15)',
          transition: 'all 0.25s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, #FE2C55 0%, #E01E45 100%)';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(254, 44, 85, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(135deg, #111111 0%, #2A2A2A 100%)';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 14px rgba(0,0,0,0.15)';
        }}
      >
        <span>Xem kênh trên TikTok</span>
        <span>↗</span>
      </a>
    </div>
  );
};

// ============================================================================
// THẺ VIDEO (phẳng, không khung; bấm vào để xem trực tiếp trên portfolio)
// ============================================================================
const VideoProductCard: React.FC<{ video: TikTokVideoItem; onPlay: () => void }> = ({ video, onPlay }) => (
  <div className="media-card">
    <div
      className="media-thumb"
      onClick={onPlay}
      role="button"
      tabIndex={0}
      aria-label={video.title}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlay();
        }
      }}
    >
      <img src={video.thumbnail} alt={video.title} draggable={false} />
      <div className="media-play" style={{ backgroundColor: 'rgba(254, 44, 85, 0.9)' }}>▶</div>
    </div>
    <h4 className="media-title" title={video.title}>{video.title}</h4>
    {video.views && (
      <div className="media-meta">
        <span title="Lượt xem">👁️ {video.views}</span>
        <span title="Lượt tim" style={{ color: '#D84E74' }}>❤️ {video.likes}</span>
        <span title="Bình luận" style={{ color: 'var(--text-dark)' }}>💬 {video.comments}</span>
      </div>
    )}
  </div>
);
