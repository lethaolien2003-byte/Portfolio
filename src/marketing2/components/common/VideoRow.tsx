import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext.tsx';

/**
 * Một dòng video kéo ngang: máy tính hiện 4 video, kéo chuột / bấm mũi tên / vuốt để xem tiếp.
 */
export const VideoRow: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, startLeft: 0, moved: false });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateArrows);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateArrows, children]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const el = trackRef.current;
      if (!el || !drag.current.active) return;
      const dx = e.clientX - drag.current.startX;
      if (!drag.current.moved && Math.abs(dx) > 6) {
        drag.current.moved = true;
        el.classList.add('is-dragging');
      }
      if (drag.current.moved) el.scrollLeft = drag.current.startLeft - dx;
    };
    const onUp = () => {
      const el = trackRef.current;
      if (!el || !drag.current.active) return;
      drag.current.active = false;
      el.classList.remove('is-dragging');
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  const scrollPage = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: 'smooth' });
  };

  return (
    <div className="video-row">
      <div className="video-row-stage">
      <div
        ref={trackRef}
        className={`video-row-track${canPrev || canNext ? ' is-scrollable' : ''}`}
        onScroll={updateArrows}
        onMouseDown={(e) => {
          if (e.button !== 0 || !trackRef.current) return;
          drag.current = { active: true, startX: e.clientX, startLeft: trackRef.current.scrollLeft, moved: false };
        }}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          // Vừa kéo xong thì không mở video
          if (drag.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            drag.current.moved = false;
          }
        }}
      >
        {children}
      </div>
      {canPrev && (
        <button type="button" className="video-row-arrow prev" aria-label="Video trước" onClick={() => scrollPage(-1)}>‹</button>
      )}
      {canNext && (
        <button type="button" className="video-row-arrow next" aria-label="Video tiếp theo" onClick={() => scrollPage(1)}>›</button>
      )}
      </div>

      {(canPrev || canNext) && (
        <button type="button" className="video-row-hint" onClick={() => scrollPage(canNext ? 1 : -1)}>
          {!canNext && <span className="hint-arrow back">←</span>}
          <span>{t(canNext ? 'Kéo qua để xem thêm' : 'Đã hết, kéo lại để xem từ đầu')}</span>
          {canNext && <span className="hint-arrow">→</span>}
        </button>
      )}

      <style>{`
        .video-row { container-type: inline-size; --row-gap: 20px; --card-w: calc((100cqw - 3 * var(--row-gap)) / 4); }
        .video-row-stage { position: relative; }
        /* Thẻ phẳng: chỉ có ảnh bo góc và chữ, không viền, không nền */
        .media-card { width: min(calc(var(--card-w) * var(--media-ratio, 0.75) / 0.75), 100cqw); }
        .media-thumb {
          position: relative;
          display: block;
          width: 100%;
          height: calc(var(--card-w) * 4 / 3);
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
        }
        .media-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.4s ease; }
        .media-card:hover .media-thumb img { transform: scale(1.04); }
        .media-thumb:focus-visible { outline: 3px solid var(--pink-primary); outline-offset: 2px; }
        .media-play {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          font-size: 1.1rem;
          padding-left: 3px;
        }
        .media-title {
          margin: 10px 0 6px;
          font-size: 0.86rem;
          font-weight: 700;
          color: var(--text-dark);
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          min-height: 2.8em;
        }
        .media-meta { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 0.78rem; font-weight: 700; color: var(--matcha-deep); }
        .media-meta a, .media-meta button {
          background: none;
          border: none;
          padding: 0;
          font: inherit;
          color: var(--pink-deep);
          text-decoration: none;
          cursor: pointer;
        }
        .media-meta a:hover, .media-meta button:hover { text-decoration: underline; }
        .video-row-hint {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin: 0 auto 8px;
          padding: 4px 14px;
          background: none;
          border: none;
          color: var(--pink-deep);
          font-family: inherit;
          font-size: 0.92rem;
          font-weight: 700;
          cursor: pointer;
        }
        .video-row-hint .hint-arrow { display: inline-block; font-size: 1.1rem; animation: video-row-nudge 1.2s ease-in-out infinite; }
        .video-row-hint .hint-arrow.back { animation-direction: reverse; }
        @keyframes video-row-nudge {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(7px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .video-row-hint .hint-arrow { animation: none; }
        }
        .video-row-track {
          display: flex;
          gap: var(--row-gap);
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          padding: 4px 0 12px;
          scrollbar-width: none;
        }
        .video-row-track::-webkit-scrollbar { display: none; }
        .video-row-track.is-scrollable { cursor: grab; }
        .video-row-track.is-dragging { cursor: grabbing; scroll-snap-type: none; user-select: none; }
        .video-row-track.is-dragging * { cursor: grabbing !important; }
        .video-row-track > * {
          flex: 0 0 auto;
          min-width: 0;
          scroll-snap-align: start;
        }
        .video-row-arrow {
          position: absolute;
          top: 40%;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(216, 78, 116, 0.25);
          background: #FFFFFF;
          color: var(--pink-deep);
          font-size: 1.5rem;
          line-height: 1;
          padding: 0 0 3px;
          cursor: pointer;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.16);
          z-index: 3;
        }
        .video-row-arrow.prev { left: -14px; }
        .video-row-arrow.next { right: -14px; }
        @media (max-width: 768px) {
          .video-row { --row-gap: 12px; --card-w: calc((100cqw - var(--row-gap)) / 1.75); }
          .media-title { font-size: 0.8rem; }
          .media-meta { font-size: 0.74rem; gap: 4px 10px; }
          .video-row-arrow { display: none; }
        }
      `}</style>
    </div>
  );
};
