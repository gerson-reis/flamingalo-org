import type { SocialLink } from '../../types';
import type { Language } from '../../i18n';

// One list per language: the cards are shown on both the English and the Portuguese pages.
export const SOCIAL_LINKS: Record<Language, SocialLink[]> = {
  en: [
    {
      title: "Flamingalo 2026",
      description: "Join the Flamingler's Hub Telegram group – the jumping off point for all things Flamingalo 2026!",
      buttonText: "Join Flamingalo Burn",
      buttonUrl: "https://t.me/+8rF8c-tPM9c5MGU0"
    },
    {
      title: "Instagram",
      description: "Follow us on Instagram for the latest Flamingalo updates and info about our events and gatherings.",
      buttonText: "Instagram",
      buttonUrl: "https://www.instagram.com/flamingalo.pt/"
    },
    {
      title: "Facebook",
      description: "We also share Flamingalo things on Facebook, where you can also add our events to your calendar.",
      buttonText: "Facebook",
      buttonUrl: "https://www.facebook.com/groups/flamingalo/"
    },
    {
      title: "Flamingalo News",
      description: "Join our Telegram newsletter channel to stay up to date.",
      buttonText: "Telegram Newsletter",
      buttonUrl: "https://t.me/flamingalo_news"
    },
    {
      title: "Email Newsletter",
      description: "Subscribe to our email newsletter to get crucial Flamingalo information delivered straight to your inbox.",
      buttonText: "Email Newsletter",
      buttonUrl: "https://subscribepage.io/Flamingalo"
    },
    {
      title: "FlamingalORG",
      description: "Join the org and help make the event possible! We're currently looking for event time co-leads and people interested in making Flamingalo 2026 happen. Join the FlamingalORG group on Telegram to get started!",
      buttonText: "Join FlamingalORG",
      buttonUrl: "https://t.me/+FbxEFFkN5n43ZDVi"
    }
  ],
  pt: [
    {
      title: "Flamingalo 2026",
      description: "Junte-se ao grupo Flamingler's Hub no Telegram – o ponto de partida para tudo o que é Flamingalo 2026!",
      buttonText: "Entrar no Flamingalo Burn",
      buttonUrl: "https://t.me/+8rF8c-tPM9c5MGU0"
    },
    {
      title: "Instagram",
      description: "Siga-nos no Instagram para as últimas novidades do Flamingalo e informações sobre os nossos eventos e encontros.",
      buttonText: "Instagram",
      buttonUrl: "https://www.instagram.com/flamingalo.pt/"
    },
    {
      title: "Facebook",
      description: "Também partilhamos novidades do Flamingalo no Facebook, onde pode adicionar os nossos eventos ao seu calendário.",
      buttonText: "Facebook",
      buttonUrl: "https://www.facebook.com/groups/flamingalo/"
    },
    {
      title: "Flamingalo News",
      description: "Junte-se ao nosso canal de novidades no Telegram para estar sempre a par.",
      buttonText: "Newsletter no Telegram",
      buttonUrl: "https://t.me/flamingalo_news"
    },
    {
      title: "Newsletter por email",
      description: "Subscreva a nossa newsletter por email para receber as informações essenciais do Flamingalo diretamente na sua caixa de entrada.",
      buttonText: "Newsletter por email",
      buttonUrl: "https://subscribepage.io/Flamingalo"
    },
    {
      title: "FlamingalORG",
      description: "Junte-se à organização e ajude a tornar o evento possível! De momento, procuramos colíderes de equipa para os dias do evento e pessoas interessadas em fazer acontecer o Flamingalo 2026. Entre no grupo FlamingalORG no Telegram para começar!",
      buttonText: "Entrar no FlamingalORG",
      buttonUrl: "https://t.me/+FbxEFFkN5n43ZDVi"
    }
  ],
};

export const EVENT_INFO = {
  title: "Mundo Bizarro",
  date: "April 30 – May 5",
  location: "Alentejo, Portugal",
  ctaText: "Get Flicket",
  ctaLink: "https://docs.google.com/forms/d/e/1FAIpQLScs8aI-l4wNJsx-DzniUFuuZE5TOFTVsRtmzK8fiW-8_zx-qw/viewform?usp=header",
  survivalGuideUrl: "https://drive.google.com/file/d/1vd2aHBn61nMJj_PD7GqsoHOPr73e7DNK/view?usp=sharing"
};

export const SITE_INFO = {
  logoUrl: "/flamingalo-logo-text-2025-v1.png",
  logoAlt: "Flamingalo Burn Portugal",
  description: "The pink-feathered Burning Man-inspired event in Portugal"
};

