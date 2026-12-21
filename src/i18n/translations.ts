export type LanguageCode = 'auto' | 'en' | 'de' | 'fr' | 'es';
export type ResolvedLanguage = 'en' | 'de' | 'fr' | 'es';

export interface Translations {
  emailLabel: string;
  passwordLabel: string;
  showPassword: string;
  hidePassword: string;
  storePassword: string;
  storePasswordHint: string;
  loginButton: string;
  signUpButton: string;
  switchThemeButton: string;
  lostAccessButton: string;
  privacyPolicy: string;
  legalNotice: string;
  languagePrefix: string;
  languageAuto: string;
  androidTitle: string;
  iosTitle: string;
  fdroidTitle: string;
  errEmailRequired: string;
  errEmailInvalid: string;
  errPasswordRequired: string;
  errRecoveryCodeRequired: string;
  demoStatus: string;
  recoveryTitle: string;
  recoveryCodeLabel: string;
  recoverySubmit: string;
  recoveryBack: string;
  recoveryStatus: string;
  modalClose: string;
  signUpTitle: string;
  signUpBody: string;
  privacyTitle: string;
  privacyBody: string;
  legalTitle: string;
  legalBody: string;
  storeTitle: string;
  storeBody: string;
}

export const LANGUAGE_OPTIONS: {code: LanguageCode; label: string}[] = [
  {code: 'auto', label: 'Automatic'},
  {code: 'en', label: 'English'},
  {code: 'de', label: 'Deutsch'},
  {code: 'fr', label: 'Français'},
  {code: 'es', label: 'Español'},
];

export function resolveLanguage(code: LanguageCode): ResolvedLanguage {
  if (code !== 'auto') return code;
  const nav = (typeof navigator !== 'undefined' ? navigator.language : 'en')
    .slice(0, 2)
    .toLowerCase();
  if (nav === 'de' || nav === 'fr' || nav === 'es') return nav;
  return 'en';
}

export const TRANSLATIONS: Record<ResolvedLanguage, Translations> = {
  en: {
    emailLabel: 'Email address',
    passwordLabel: 'Password',
    showPassword: 'Reveal the password',
    hidePassword: 'Hide the password',
    storePassword: 'Store password',
    storePasswordHint:
      'Only choose this option if you are using a private device.',
    loginButton: 'Log in',
    signUpButton: 'Sign up',
    switchThemeButton: 'Switch color theme',
    lostAccessButton: 'Lost account access',
    privacyPolicy: 'Privacy policy',
    legalNotice: 'Legal notice',
    languagePrefix: 'Language: ',
    languageAuto: 'Automatic',
    androidTitle: 'Android app',
    iosTitle: 'iOS app',
    fdroidTitle: 'F-Droid app',
    errEmailRequired: 'Please enter your email address.',
    errEmailInvalid: 'Please enter a valid email address.',
    errPasswordRequired: 'Please enter your password.',
    errRecoveryCodeRequired: 'Please enter your recovery code.',
    demoStatus:
      'Demo preview only — nothing was sent or stored.',
    recoveryTitle: 'Recover account',
    recoveryCodeLabel: 'Recovery code',
    recoverySubmit: 'Next',
    recoveryBack: 'Back to login',
    recoveryStatus: 'Demo preview only — recovery is simulated.',
    modalClose: 'Close',
    signUpTitle: 'Sign up (Demo)',
    signUpBody:
      'Account registration is disabled in this static UI demo. No data is collected.',
    privacyTitle: 'Privacy policy',
    privacyBody:
      'This UI demo runs strictly in browser memory. Form entries are cleared on submit and are never saved or sent anywhere.',
    legalTitle: 'Legal notice',
    legalBody:
      'This is an unaffiliated frontend demo interface for visual preview purposes only.',
    storeTitle: 'App link (Demo)',
    storeBody: 'External app store links are disabled in this UI demo.',
  },
  de: {
    emailLabel: 'E-Mail-Adresse',
    passwordLabel: 'Passwort',
    showPassword: 'Passwort anzeigen',
    hidePassword: 'Passwort verbergen',
    storePassword: 'Passwort speichern',
    storePasswordHint:
      'Diese Option nur auf einem privaten Gerät wählen.',
    loginButton: 'Anmelden',
    signUpButton: 'Registrieren',
    switchThemeButton: 'Farbthema wechseln',
    lostAccessButton: 'Kontozugriff verloren',
    privacyPolicy: 'Datenschutz',
    legalNotice: 'Impressum',
    languagePrefix: 'Sprache: ',
    languageAuto: 'Automatisch',
    androidTitle: 'Android-App',
    iosTitle: 'iOS-App',
    fdroidTitle: 'F-Droid-App',
    errEmailRequired: 'Bitte gib deine E-Mail-Adresse ein.',
    errEmailInvalid: 'Bitte gib eine gültige E-Mail-Adresse ein.',
    errPasswordRequired: 'Bitte gib dein Passwort ein.',
    errRecoveryCodeRequired: 'Bitte gib deinen Wiederherstellungscode ein.',
    demoStatus: 'Nur Demo-Vorschau — nichts wurde gesendet oder gespeichert.',
    recoveryTitle: 'Konto wiederherstellen',
    recoveryCodeLabel: 'Wiederherstellungscode',
    recoverySubmit: 'Weiter',
    recoveryBack: 'Zurück zur Anmeldung',
    recoveryStatus: 'Nur Demo-Vorschau — Wiederherstellung simuliert.',
    modalClose: 'Schließen',
    signUpTitle: 'Registrieren (Demo)',
    signUpBody:
      'Die Kontoerstellung ist in dieser statischen Demo deaktiviert.',
    privacyTitle: 'Datenschutz',
    privacyBody:
      'Diese UI-Demo läuft nur lokal im Browser. Eingaben werden nie gespeichert oder übertragen.',
    legalTitle: 'Impressum',
    legalBody: 'Unabhängige Frontend-Demo nur zur visuellen Vorschau.',
    storeTitle: 'App-Link (Demo)',
    storeBody: 'Externe Store-Links sind in dieser UI-Demo deaktiviert.',
  },
  fr: {
    emailLabel: 'Adresse e-mail',
    passwordLabel: 'Mot de passe',
    showPassword: 'Afficher le mot de passe',
    hidePassword: 'Masquer le mot de passe',
    storePassword: 'Enregistrer le mot de passe',
    storePasswordHint:
      'Ne cochez cette option que sur un appareil privé.',
    loginButton: 'Connexion',
    signUpButton: 'Créer un compte',
    switchThemeButton: 'Changer de thème',
    lostAccessButton: 'Accès au compte perdu',
    privacyPolicy: 'Politique de confidentialité',
    legalNotice: 'Mentions légales',
    languagePrefix: 'Langue : ',
    languageAuto: 'Automatique',
    androidTitle: 'Application Android',
    iosTitle: 'Application iOS',
    fdroidTitle: 'Application F-Droid',
    errEmailRequired: 'Veuillez saisir votre adresse e-mail.',
    errEmailInvalid: 'Veuillez saisir une adresse e-mail valide.',
    errPasswordRequired: 'Veuillez saisir votre mot de passe.',
    errRecoveryCodeRequired: 'Veuillez saisir votre code de récupération.',
    demoStatus: 'Démo uniquement — rien n’a été envoyé ni enregistré.',
    recoveryTitle: 'Récupérer le compte',
    recoveryCodeLabel: 'Code de récupération',
    recoverySubmit: 'Suivant',
    recoveryBack: 'Retour à la connexion',
    recoveryStatus: 'Démo uniquement — récupération simulée.',
    modalClose: 'Fermer',
    signUpTitle: 'Inscription (Démo)',
    signUpBody: 'La création de compte est désactivée dans cette démo.',
    privacyTitle: 'Politique de confidentialité',
    privacyBody:
      'Cette démo reste entièrement locale. Aucune saisie n’est enregistrée ni transmise.',
    legalTitle: 'Mentions légales',
    legalBody: 'Interface de démonstration frontend uniquement.',
    storeTitle: 'Lien app (Démo)',
    storeBody: 'Les liens externes sont désactivés dans cette démo.',
  },
  es: {
    emailLabel: 'Correo electrónico',
    passwordLabel: 'Contraseña',
    showPassword: 'Mostrar la contraseña',
    hidePassword: 'Ocultar la contraseña',
    storePassword: 'Guardar contraseña',
    storePasswordHint:
      'Elige esta opción solo si usas un dispositivo privado.',
    loginButton: 'Iniciar sesión',
    signUpButton: 'Registrarse',
    switchThemeButton: 'Cambiar tema de color',
    lostAccessButton: 'Acceso a la cuenta perdido',
    privacyPolicy: 'Política de privacidad',
    legalNotice: 'Aviso legal',
    languagePrefix: 'Idioma: ',
    languageAuto: 'Automático',
    androidTitle: 'App de Android',
    iosTitle: 'App de iOS',
    fdroidTitle: 'App de F-Droid',
    errEmailRequired: 'Por favor, introduce tu correo electrónico.',
    errEmailInvalid: 'Por favor, introduce un correo electrónico válido.',
    errPasswordRequired: 'Por favor, introduce tu contraseña.',
    errRecoveryCodeRequired: 'Por favor, introduce tu código de recuperación.',
    demoStatus: 'Solo demostración — nada se envió ni guardó.',
    recoveryTitle: 'Recuperar cuenta',
    recoveryCodeLabel: 'Código de recuperación',
    recoverySubmit: 'Siguiente',
    recoveryBack: 'Volver al inicio de sesión',
    recoveryStatus: 'Solo demostración — recuperación simulada.',
    modalClose: 'Cerrar',
    signUpTitle: 'Registro (Demo)',
    signUpBody: 'El registro está deshabilitado en esta demo estática.',
    privacyTitle: 'Política de privacidad',
    privacyBody:
      'Esta demo funciona únicamente en la memoria del navegador. Nada se almacena ni se envía.',
    legalTitle: 'Aviso legal',
    legalBody: 'Interfaz de demostración frontend únicamente.',
    storeTitle: 'Enlace app (Demo)',
    storeBody: 'Los enlaces externos están deshabilitados en esta demo.',
  },
};
