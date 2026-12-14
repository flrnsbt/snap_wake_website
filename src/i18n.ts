export type Lang = 'en' | 'fr';

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

const en = {
  nav: {
    features: 'Features',
    download: 'Download',
    getApp: 'Get the app',
  },
  hero: {
    badge: 'Wake up. For real.',
    title: "An alarm clock that won't let you snooze.",
    subtitle: "SnapWake won't dismiss with a tap — scan a registered object, solve math problems, or chain challenges until you're really awake.",
    cta: 'Download SnapWake',
    learnMore: 'See how it works →',
  },
  features: {
    title: "Built for people who can't wake up.",
    items: [
      {
        title: 'Scan challenges',
        body: 'Register a real-world object from multiple angles, then prove it to the camera. Verified on-device with a quantized DINOv2 model — photos never leave your phone.',
      },
      {
        title: 'Math challenges',
        body: 'Randomized arithmetic problems with multiple-choice answers to keep your sleepy brain honest.',
      },
      {
        title: 'Challenge chains',
        body: 'Stack challenges in order — the alarm keeps ringing until every single one is completed.',
      },
      {
        title: 'Safety PIN',
        body: 'An optional 4–8 digit PIN protects the emergency cancel path, gated by failed attempts or scan time.',
      },
      {
        title: 'Sound & vibration',
        body: 'Bundled ringtones, custom audio import with trimming, custom vibration patterns, and a gentle fade-in.',
      },
      {
        title: 'Reliable & private',
        body: 'Exact alarms on Android, AlarmKit on iOS 26+, boot recovery, and a fully local-first design — no account, no backend.',
      },
    ],
  },
  gallery: {
    title: 'Inside the app',
    items: [
      'Your alarms, at a glance',
      'Build an alarm in seconds',
      'Stack challenges in order',
      'Register an object to prove',
      'Verified on-device — private by design',
      'Tweak sounds & vibrations',
    ],
  },
  download: {
    title: 'Get SnapWake',
    subtitle: 'Free for personal use. Download the latest release for your platform.',
    androidSub: 'APK · pick your build',
    iosSub: 'IPA · sideload / AltStore',
    cta: 'Download →',
    allReleases: 'View all releases on GitHub →',
  },
  footer: {
    rights: 'All rights reserved.',
    releases: 'GitHub Releases',
  },
};

const fr: typeof en = {
  nav: {
    features: 'Fonctionnalités',
    download: 'Télécharger',
    getApp: 'Télécharger l’app',
  },
  hero: {
    badge: 'Réveillez-vous. Pour de vrai.',
    title: 'Un réveil qui ne vous laisse pas faire la sieste.',
    subtitle: "SnapWake ne s'éteint pas d'un simple appui — scannez un objet enregistré, résolvez des calculs ou enchaînez les défis jusqu'à ce que vous soyez vraiment debout.",
    cta: 'Télécharger SnapWake',
    learnMore: 'Voir comment ça marche →',
  },
  features: {
    title: 'Conçu pour ceux qui n’arrivent pas à se réveiller.',
    items: [
      {
        title: 'Défis photo',
        body: 'Enregistrez un objet réel sous plusieurs angles, puis montrez-le à la caméra. Vérification 100 % sur l’appareil grâce à un modèle DINOv2 — vos photos ne quittent jamais le téléphone.',
      },
      {
        title: 'Défis maths',
        body: 'Des calculs aléatoires avec réponses à choix multiples pour forcer votre cerveau endormi à se réveiller.',
      },
      {
        title: 'Défis en chaîne',
        body: 'Enchaînez les défis dans l’ordre — l’alarme continue de sonner tant que le dernier n’est pas terminé.',
      },
      {
        title: 'Code de sécurité',
        body: 'Un code PIN optionnel de 4 à 8 chiffres protège l’annulation d’urgence, débloquée après des échecs ou un temps de scan.',
      },
      {
        title: 'Sons et vibrations',
        body: 'Sonneries intégrées, import audio personnalisé avec rognage, motifs de vibration sur mesure et fondu à l’allumage.',
      },
      {
        title: 'Fiable et privé',
        body: 'Alarmes exactes sur Android, AlarmKit sur iOS 26+, reprise après redémarrage et conception 100 % locale — pas de compte, pas de serveur.',
      },
    ],
  },
  gallery: {
    title: 'Dans l’app',
    items: [
      'Toutes vos alarmes en un coup d’œil',
      'Créez une alarme en quelques secondes',
      'Enchaînez les défis dans l’ordre',
      'Enregistrez un objet à prouver',
      'Vérifié sur l’appareil — privé par design',
      'Ajustez sons et vibrations',
    ],
  },
  download: {
    title: 'Télécharger SnapWake',
    subtitle: 'Gratuit pour un usage personnel. Téléchargez la dernière version pour votre plateforme.',
    androidSub: 'APK · choisissez votre build',
    iosSub: 'IPA · sideload / AltStore',
    cta: 'Télécharger →',
    allReleases: 'Voir toutes les versions sur GitHub →',
  },
  footer: {
    rights: 'Tous droits réservés.',
    releases: 'Versions GitHub',
  },
};

export const dicts: Record<Lang, typeof en> = { en, fr };

export function detectLang(): Lang {
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'fr') return param;
  const stored = window.localStorage.getItem('snapwake-lang');
  if (stored === 'en' || stored === 'fr') return stored;
  return navigator.language.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

export function applyLang(lang: Lang) {
  window.localStorage.setItem('snapwake-lang', lang);
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState(null, '', url);
}
