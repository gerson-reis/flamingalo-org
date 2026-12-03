import React from 'react';
import type { FooterProps } from '../../types';
import { useTranslations, type Language } from '../../i18n/utils';
import type { Language as LangType } from '../../i18n';

interface Footer2026Props extends FooterProps {
  lang?: LangType;
}

export const Footer: React.FC<Footer2026Props> = ({
  description,
  lang = 'en'
}) => {
  const t = useTranslations(lang);
  const finalDescription = description || t('site.description');
  
  return (
    <footer id="site-footer" className="site-footer">
      <div className="footer-inner">
        <div className="site-branding">
          <p className="site-description">{finalDescription}</p>
          <p className="site-credits">
            {t('footer.iconsCredit')}{' '}
            <a href="https://openmoji.org" target="_blank" rel="noopener noreferrer">OpenMoji</a>{' '}
            (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>)
          </p>
        </div>
      </div>
    </footer>
  );
};

