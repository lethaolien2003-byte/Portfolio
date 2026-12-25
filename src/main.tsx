import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';

import { LanguageProvider } from './context/LanguageContext.tsx';

// Các bản sao gửi khách, mỗi bản có code riêng nên sửa bản này không ảnh hưởng bản kia:
//   Bản sao 1: #/marketing    -> src/marketing/
//   Bản sao 2: #/marketing-2  -> src/marketing2/
import MarketingApp from './marketing/MarketingApp.tsx';
import { LanguageProvider as MarketingLanguageProvider } from './marketing/context/LanguageContext.tsx';
import Marketing2App from './marketing2/Marketing2App.tsx';
import { LanguageProvider as Marketing2LanguageProvider } from './marketing2/context/LanguageContext.tsx';

type SiteVersion = 'main' | 'marketing' | 'marketing-2';

const getVersion = (): SiteVersion => {
  const hash = window.location.hash;
  if (/^#\/?marketing-2(\/|$)/.test(hash)) return 'marketing-2';
  if (/^#\/?marketing(\/|$)/.test(hash)) return 'marketing';
  return 'main';
};

const Root: React.FC = () => {
  const [version, setVersion] = useState<SiteVersion>(getVersion);

  useEffect(() => {
    const onHashChange = () => setVersion(getVersion());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (version === 'marketing-2') {
    return (
      <Marketing2LanguageProvider>
        <Marketing2App />
      </Marketing2LanguageProvider>
    );
  }
  if (version === 'marketing') {
    return (
      <MarketingLanguageProvider>
        <MarketingApp />
      </MarketingLanguageProvider>
    );
  }
  return (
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
