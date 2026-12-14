export type Lang = 'en' | 'fr';

export const LANGS: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
];

const en = {
  nav: {
    features: 'Features',
    download: 'Download',
    getApp: 'Get the app',
  },
  hero: {
    badge: 'For mornings when getting up is hard',
    title: 'The alarm that helps you get out of bed',
    subtitle: 'Complete a challenge to stop your alarm. Hold a registered object up to the camera, solve a math problem, or complete several challenges in order.',
    cta: 'Download SnapWake',
    learnMore: 'See how it works →',
    alarmAlt: 'SnapWake screen for setting a new alarm',
    verificationAlt: 'SnapWake screen verifying an object with the camera',
  },
  demo: {
    nav: 'Demo',
    title: 'Try SnapWake',
    body: 'Explore the app and try its alarm challenges in your browser.',
    open: 'Open demo in a new tab ↗',
    unavailable: 'The demo could not be loaded here. You can still open it in a new tab.',
    frameTitle: 'Interactive SnapWake demo',
  },
  features: {
    title: 'Set up an alarm that works for you',
    items: [
      {
        title: 'Object recognition',
        body: 'Photograph an object from several angles to register it. When the alarm rings, show the same object to the camera. Recognition happens on your device, so your photos stay on your phone.',
      },
      {
        title: 'Math challenges',
        body: 'Solve a randomly generated arithmetic problem by choosing the correct answer.',
      },
      {
        title: 'Challenge sequences',
        body: 'Choose several challenges and set their order. The alarm keeps ringing until you complete them all.',
      },
      {
        title: 'Open source, free, and ad-free',
        body: 'SnapWake is completely free and respects your privacy. The app runs on your device without ads, an account, or a server.',
      },
      {
        title: 'Sound and vibration',
        body: 'Choose a built-in ringtone or import and trim an audio file. Customize the vibration pattern and set the alarm volume to rise gradually.',
      },
      {
        title: 'Alarm scheduling',
        body: 'SnapWake uses exact alarms on Android and AlarmKit on iOS 26 and later. Scheduled alarms are restored after a restart.',
      },
    ],
  },
  gallery: {
    title: 'Inside the app',
    items: [
      'View your alarms',
      'Set a new alarm',
      'Choose a challenge',
      'Register an object',
      'Verify an object',
      'Sound and vibration settings',
    ],
  },
  download: {
    title: 'Get SnapWake',
    subtitle: 'SnapWake is completely free and has no ads.',
    androidSub: 'APK · choose a version for your device',
    iosSub: 'IPA · install manually (for example, with AltStore)',
    universal: 'Universal',
    cta: 'Download →',
    allReleases: 'View all releases on GitHub →',
  },
  support: {
    title: 'Support SnapWake',
  },
  footer: {
    rights: 'All rights reserved.',
    releases: 'Releases on GitHub',
  },
};

const fr: typeof en = {
  nav: {
    features: 'Fonctionnalités',
    download: 'Télécharger',
    getApp: 'Télécharger l\'app',
  },
  hero: {
    badge: 'Pour les réveils difficiles',
    title: 'Le réveil qui vous aide à sortir du lit',
    subtitle: 'Pour arrêter la sonnerie, montrez à la caméra un objet que vous avez enregistré, résolvez un calcul ou relevez plusieurs défis dans l\'ordre.',
    cta: 'Télécharger SnapWake',
    learnMore: 'Voir comment fonctionne SnapWake →',
    alarmAlt: 'Écran de création d\'une alarme dans SnapWake',
    verificationAlt: 'Écran de vérification d\'un objet à l\'aide de la caméra dans SnapWake',
  },
  demo: {
    nav: 'Démo',
    title: 'Essayez SnapWake',
    body: 'Explorez l\'application et essayez les défis du réveil dans votre navigateur.',
    open: 'Ouvrir la démo dans un nouvel onglet ↗',
    unavailable: 'La démo n\'a pas pu être chargée ici. Vous pouvez toujours l\'ouvrir dans un nouvel onglet.',
    frameTitle: 'Démo interactive de SnapWake',
  },
  features: {
    title: 'Personnalisez votre réveil',
    items: [
      {
        title: 'Reconnaissance d\'objets',
        body: 'Photographiez un objet sous plusieurs angles pour l\'enregistrer. Quand l\'alarme sonne, présentez le même objet à la caméra. Votre téléphone reconnaît l\'objet sans envoyer vos photos.',
      },
      {
        title: 'Calculs Mathématiques',
        body: 'Un calcul est généré au hasard. Arrêtez l\'alarme en séléctionnant la bonne réponse parmi celles proposées.',
      },
      {
        title: 'Défis à enchaîner',
        body: 'Choisissez plusieurs défis et définissez leur ordre. La sonnerie continue jusqu\'à ce que vous les ayez tous relevés.',
      },
      {
        title: 'Open source, gratuit et sans publicité',
        body: 'SnapWake est entièrement gratuit et respecte votre vie privée. L\'application fonctionne sur votre appareil, sans publicité, sans compte et sans serveur.',
      },
      {
        title: 'Sons et vibrations',
        body: 'Choisissez une sonnerie intégrée ou importez un fichier audio pour en sélectionner un extrait. Personnalisez les vibrations et faites monter progressivement le volume de la sonnerie.',
      },
      {
        title: 'Programmation des alarmes',
        body: 'SnapWake programme les alarmes à l\'heure exacte sur Android et utilise AlarmKit à partir d\'iOS 26. Les alarmes programmées sont rétablies après un redémarrage.',
      },
    ],
  },
  gallery: {
    title: 'Aperçu de l\'application',
    items: [
      'Consulter vos alarmes',
      'Programmer une alarme',
      'Choisir un défi',
      'Enregistrer un objet',
      'Vérifier un objet',
      'Régler les sons et les vibrations',
    ],
  },
  download: {
    title: 'Télécharger SnapWake',
    subtitle: 'SnapWake est entièrement gratuit et sans publicité.',
    androidSub: 'APK · choisissez le fichier adapté à votre appareil',
    iosSub: 'IPA · installation manuelle (par exemple avec AltStore)',
    universal: 'Universel',
    cta: 'Télécharger →',
    allReleases: 'Voir toutes les versions sur GitHub →',
  },
  support: {
    title: 'Soutenir SnapWake',
  },
  footer: {
    rights: 'Tous droits réservés.',
    releases: 'Versions sur GitHub',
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
  window.postMessage({
    'type': 'snapwake:set-locale',
    'languageCode': lang
  }, import.meta.env.VITE_DEMO_APP_URL);
}
