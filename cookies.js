/*
 * Gestion du consentement aux cookies (tarteaucitron.js, hébergé localement).
 *
 * Services soumis à consentement :
 *   - Google Analytics (GA4)  -> chargé uniquement après acceptation ;
 *   - YouTube                 -> lecteur chargé uniquement après acceptation.
 *
 * La langue suit l'attribut lang de la page (<html lang="fr"> ou "en").
 * Le choix du visiteur est conservé 6 mois (recommandation CNIL).
 */
(function () {
  'use strict';

  var isEn = (document.documentElement.getAttribute('lang') || '').slice(0, 2) === 'en';

  var privacyUrl = isEn ? '/en/privacy-policy.html#cookies' : '/politique-de-confidentialite.html#cookies';

  var texts = {
    fr: {
      alertBigPrivacy:
        'Ce site utilise des cookies de Google pour mesurer son audience (Google Analytics) ' +
        'et afficher des vidéos YouTube. Ils ne sont déposés qu\'avec votre accord, que vous pouvez ' +
        'retirer à tout moment via le lien «\u00a0Gérer les cookies\u00a0» en bas de page. ' +
        '<a href="' + privacyUrl + '">En savoir plus</a>',
      acceptAll: 'Accepter',
      denyAll: 'Refuser',
      personalize: 'Personnaliser',
      'engage-youtube':
        'Cette vidéo est hébergée par YouTube. Pour la regarder, autorisez les cookies de YouTube (Google).',
      allow: 'Autoriser'
    },
    en: {
      alertBigPrivacy:
        'This site uses Google cookies to measure its audience (Google Analytics) and to display ' +
        'YouTube videos. They are only set with your consent, which you can withdraw at any time ' +
        'via the “Cookie settings” link at the bottom of the page. ' +
        '<a href="' + privacyUrl + '">Learn more</a>',
      acceptAll: 'Accept',
      denyAll: 'Decline',
      personalize: 'Customize',
      'engage-youtube':
        'This video is hosted by YouTube. To watch it, please allow YouTube (Google) cookies.',
      allow: 'Allow'
    }
  };

  // Variables lues par tarteaucitron au chargement de son script.
  window.tarteaucitronForceLanguage = isEn ? 'en' : 'fr';
  window.tarteaucitronCustomText = isEn ? texts.en : texts.fr;
  window.tarteaucitronForceExpire = 183; // jours (~6 mois)

  var script = document.createElement('script');
  script.src = '/tarteaucitron/tarteaucitron.min.js';
  script.onload = function () {
    tarteaucitron.init({
      privacyUrl: '',               // lien intégré dans le texte du bandeau
      bodyPosition: 'top',          // bandeau placé en début de <body> (accessibilité)
      hashtag: '#tarteaucitron',    // ouvre le panneau depuis le lien « Gérer les cookies »
      cookieName: 'tarteaucitron',
      orientation: 'bottom',
      groupServices: false,
      showDetailsOnClick: true,
      serviceDefaultState: 'wait',
      showAlertSmall: false,
      cookieslist: false,
      closePopup: false,
      showIcon: false,              // remplacé par le lien en pied de page
      adblocker: false,
      DenyAllCta: true,
      AcceptAllCta: true,
      highPrivacy: true,            // aucun service avant consentement explicite
      alwaysNeedConsent: false,
      handleBrowserDNTRequest: false,
      removeCredit: true,
      moreInfoLink: true,
      useExternalCss: true,         // CSS chargée par la page (tarteaucitron + cookies.css)
      useExternalJs: false,
      mandatory: true,
      mandatoryCta: false,
      googleConsentMode: false,     // GA ne se charge pas du tout en cas de refus
      partnersList: false
    });

    tarteaucitron.user.gtagUa = 'G-7RKC02J4GS';
    (tarteaucitron.job = tarteaucitron.job || []).push('gtag');
    (tarteaucitron.job = tarteaucitron.job || []).push('youtube');
  };
  document.head.appendChild(script);
})();
