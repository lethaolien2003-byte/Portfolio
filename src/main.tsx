import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import { LanguageProvider } from './context/LanguageContext.tsx';

// Bản sao gửi khách: mọi đường dẫn #/marketing và #/marketing/<trang>.
// Code riêng nằm trong src/marketing/, sửa ở đó không ảnh hưởng bản chính.
import MarketingApp from './marketing/MarketingApp.tsx';
import { LanguageProvider as MarketingLanguageProvider } from './marketing/context/LanguageContext.tsx';

const isMarketingHash = () => /^#\/?marketing(\/|$)/.test(window.location.hash);

const Root: React.FC = () => {
  const [isMarketing, setIsMarketing] = useState(isMarketingHash);

  useEffect(() => {
    const onHashChange = () => setIsMarketing(isMarketingHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return isMarketing ? (
    <MarketingLanguageProvider>
      <MarketingApp />
    </MarketingLanguageProvider>
  ) : (
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
