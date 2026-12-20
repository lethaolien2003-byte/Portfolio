import React from 'react';
import { NavPage } from '../types/portfolio.ts';
import { useLanguage } from '../context/LanguageContext.tsx';

interface AIMarketingPageProps {
  onNavigate: (page: NavPage) => void;
}

/**
 * TRANG "PHÒNG MARKETING AI" (bản gửi khách)
 * Mô phỏng hệ thống AI Agent đang vận hành thực tế, không nêu tên thương hiệu.
 */

const benefits: { title: string; desc: string }[] = [
  { title: 'Tiết kiệm thời gian', desc: 'Nghiên cứu xu hướng, soạn bài, làm phụ đề, dựng hiệu ứng video được AI xử lý trong vài phút thay vì vài giờ.' },
  { title: 'Tăng độ phủ đa nền tảng', desc: 'Cùng một định hướng nội dung được triển khai đồng thời trên TikTok, Facebook, Threads và các hội nhóm, duy trì tương tác cộng đồng đều đặn mỗi ngày.' },
  { title: 'Bộ máy tinh gọn, chi phí thấp', desc: 'Một nhân sự marketing điều phối nhiều vị trí AI, đảm đương khối lượng công việc tương đương một phòng marketing nhỏ.' },
  { title: 'Luôn bắt kịp xu hướng', desc: 'Chủ đề nóng được cập nhật theo tần suất và yêu cầu do nhân sự marketing đề ra, nội dung luôn có sẵn ý tưởng mới bám sát nhu cầu khách hàng.' },
  { title: 'Nhất quán thương hiệu', desc: 'Mọi đầu ra đều theo quy chuẩn và thông tin sản phẩm mới nhất, nhân sự marketing duyệt cuối nên không lo sai lệch thông điệp.' },
  { title: 'Linh hoạt theo từng doanh nghiệp', desc: 'Có thể thêm, bớt hoặc điều chỉnh vị trí AI khi doanh nghiệp mở kênh mới hay thay đổi chiến lược.' }
];


const principles: string[] = [
  'Con người duyệt cuối: AI chỉ xuất bản nội dung đã được trưởng phòng phê duyệt.',
  'Không bịa thông tin: chỉ dùng dữ liệu sản phẩm đã xác nhận.',
  'Tăng trưởng bền vững: giãn nhịp tương tác, dừng ngay khi nền tảng cảnh báo.'
];

const sectionTitle: React.CSSProperties = {
  fontSize: '1.35rem',
  fontWeight: 800,
  color: 'var(--text-dark)',
  margin: '0 0 18px',
  fontFamily: 'var(--font-serif)'
};

export const AIMarketingPage: React.FC<AIMarketingPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="ai-marketing-page" style={{ paddingTop: '96px', minHeight: '100vh', background: '#FAFBFC' }}>
      {/* 1. HERO HEADER */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '36px 20px 24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontSize: '0.84rem', marginBottom: '12px' }}>
          <button
            onClick={() => onNavigate('home')}
            style={{ background: 'none', border: 'none', color: 'var(--matcha-leaf)', cursor: 'pointer', fontWeight: 600 }}
          >
            {t('Trang Chủ')}
          </button>
          <span style={{ color: 'var(--pink-deep)' }}>›</span>
          <span style={{ color: 'var(--pink-deep)', fontWeight: 800 }}>{t('Phòng Marketing AI')}</span>
        </div>

        <h1
          className="font-serif"
          style={{
            fontSize: 'clamp(2.2rem, 3.8vw, 3.2rem)',
            fontWeight: 800,
            color: 'var(--text-dark)',
            lineHeight: 1.25,
            marginBottom: '16px'
          }}
        >
          {t('Phòng Marketing AI')}
        </h1>

        <div style={{ maxWidth: '880px', margin: '0 auto', textAlign: 'left' }}>
          <p style={{ fontSize: '1.02rem', color: 'var(--text-dark)', lineHeight: 1.75, marginBottom: '12px' }}>
            {t('Phòng Marketing AI là mô hình kết hợp giữa nhân sự marketing và AI, tạo nên một phòng marketing tinh gọn nhưng vận hành như một đội ngũ đầy đủ. Nhân sự marketing vẫn là người cầm lái: định hướng thương hiệu, lên ý tưởng, viết kịch bản và duyệt từng sản phẩm trước khi ra mắt. AI là cánh tay nối dài, đảm nhận khối lượng lớn công việc lặp lại và triển khai đồng thời trên nhiều nền tảng, giúp tiết kiệm thời gian và mở rộng độ phủ thương hiệu mà không cần tăng thêm người.')}
          </p>
          <p style={{ fontSize: '1.02rem', color: 'var(--text-dark)', lineHeight: 1.75, margin: 0 }}>
            {t('Mỗi vị trí AI trong phòng được thiết kế riêng theo mô hình marketing của từng doanh nghiệp vừa và nhỏ: doanh nghiệp đang chạy kênh nào, khách hàng là ai, mỗi ngày cần bao nhiêu đầu việc, phòng sẽ được dựng đúng những vị trí đó, không thừa, không thiếu.')}
          </p>
        </div>

      </section>

      {/* ẢNH THẬT: SẢNH PHÒNG BAN */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '36px 20px 8px' }}>
        <figure style={{ margin: 0 }}>
          <img src="/ai-room/phong-ban.jpg" alt={t('Sảnh Phòng Marketing AI')} loading="lazy" style={{ width: '100%', display: 'block', borderRadius: '16px', boxShadow: '0 12px 36px rgba(216, 78, 116, 0.12), 0 2px 8px rgba(0,0,0,0.05)' }} />
          <figcaption style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '8px', textAlign: 'center' }}>{t('Sảnh Phòng ban: mỗi nhân sự AI có bàn làm việc riêng, trạng thái cập nhật theo thời gian thực (ảnh thật, đã ẩn thông tin thương hiệu).')}</figcaption>
        </figure>
      </section>

      {/* 3. LỢI ÍCH */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '40px 20px 8px' }}>
        <h2 style={sectionTitle}>{t('Lợi Ích Của Phòng Marketing AI')}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px 48px' }}>
          {benefits.map((b, i) => (
            <div key={b.title} style={{ display: 'flex', gap: '14px' }}>
              <div className="font-serif" style={{ fontSize: '1.6rem', fontWeight: 800, color: i % 2 === 0 ? 'var(--pink-deep)' : 'var(--matcha-leaf)', lineHeight: 1, minWidth: '34px' }}>{String(i + 1).padStart(2, '0')}</div>
              <div>
                <div style={{ fontSize: '1.02rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '4px' }}>{t(b.title)}</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{t(b.desc)}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ẢNH THẬT: TAB NHÂN SỰ */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '32px 20px 8px' }}>
        <figure style={{ margin: 0 }}>
          <img src="/ai-room/nhan-su.jpg" alt={t('Tab Nhân sự của Phòng Marketing AI')} loading="lazy" style={{ width: '100%', display: 'block', borderRadius: '16px', boxShadow: '0 12px 36px rgba(216, 78, 116, 0.12), 0 2px 8px rgba(0,0,0,0.05)' }} />
          <figcaption style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '8px', textAlign: 'center' }}>{t('Tab Nhân sự: hồ sơ từng nhân sự AI và khung chat giao việc trực tiếp (ảnh thật, đã ẩn nội dung công việc).')}</figcaption>
        </figure>
      </section>

      {/* 6. NGUYÊN TẮC VẬN HÀNH */}
      <section style={{ maxWidth: '1080px', margin: '0 auto', padding: '40px 20px 64px' }}>
        <h2 style={sectionTitle}>{t('Nguyên Tắc Vận Hành')}</h2>
        <ul style={{ margin: 0, paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {principles.map((p) => (
            <li key={p} style={{ fontSize: '0.95rem', color: 'var(--text-dark)', lineHeight: 1.6 }}>{t(p)}</li>
          ))}
        </ul>
      </section>
    </div>
  );
};
