import React from 'react';
import type { HeroProps } from '../../types';
import { useTranslations } from '../../i18n/utils';
import type { Language as LangType } from '../../i18n';
import { FLICKETS_FORM_URL } from '../../constants/2027/flickets';

interface Hero2027Props extends HeroProps {
  lang?: LangType;
}

export const Hero: React.FC<Hero2027Props> = ({
  title = "Flamingalo 2027: Birds of Play",
  date,
  location,
  lang = 'en'
}) => {
  const t = useTranslations(lang);
  
  const finalDate = date || t('edition.dates.2027');
  const finalLocation = location || t('hero.location');
  return (
    <div className="hero hero-2027">
      <h1 className="hero-title-2027">
        <img
          src="/birds-of-play-title.png"
          alt={title}
          width="1400"
          height="404"
          loading="eager"
        />
      </h1>
      <div className="hero-inner">
        <h4><span>{finalDate}</span></h4>
        <h5 className="subtitle"><span>{finalLocation}</span></h5>
        <div className="highlight">
          <div className="highlight-inner">
            <p className="buttons">
              <a
                href={FLICKETS_FORM_URL}
                className="button button--large"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="text">{t('hero.getFlickets')}</span>
              </a>
            </p>
            <p className="flickets-note"><span>{t('hero.flicketsNote')}</span></p>
          </div>
        </div>
      </div>
    </div>
  );
};

