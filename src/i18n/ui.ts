export type Locale = 'en' | 'pt' | 'es' | 'de' | 'fr';

export const locales: Locale[] = ['en', 'pt', 'es', 'de', 'fr'];

export const localeNames: Record<Locale, string> = {
  en: 'English (en-US)',
  pt: 'Português (pt-BR)',
  es: 'Español (es-ES)',
  de: 'Deutsch (de-DE)',
  fr: 'Français (fr-FR)',
};

export const htmlLangTags: Record<Locale, string> = {
  en: 'en-US',
  pt: 'pt-BR',
  es: 'es-ES',
  de: 'de-DE',
  fr: 'fr-FR',
};

export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'en') return clean;
  return clean === '/' ? `/${locale}/` : `/${locale}${clean}`;
}

export function stripLocale(pathname: string): string {
  for (const loc of locales) {
    if (loc === 'en') continue;
    if (pathname === `/${loc}` || pathname === `/${loc}/`) return '/';
    if (pathname.startsWith(`/${loc}/`)) return pathname.slice(loc.length + 1);
  }
  return pathname;
}

export interface DocCategory {
  id: string;
  label: string;
  slugs: string[];
}

export const docCategories: Record<Locale, DocCategory[]> = {
  en: [
    { id: 'start', label: 'Getting Started', slugs: ['installation', 'getting-started', 'project-structure', 'troubleshooting'] },
    { id: 'lang', label: 'Language Guide', slugs: ['variables-and-types', 'functions-and-control-flow', 'structs-and-enums', 'modules-and-imports', 'operators'] },
    { id: 'safety', label: 'Null Safety & Ownership', slugs: ['null-safety-and-ownership', 'ownership-and-borrowing'] },
    { id: 'stdlib', label: 'Standard Library', slugs: ['stdlib', 'collections', 'text-and-data', 'memory-and-os', 'networking-and-concurrency'] },
    { id: 'tooling', label: 'Project & Tooling', slugs: ['manifest', 'testing', 'cli-reference'] },
    { id: 'compiler', label: 'Compiler & Errors', slugs: ['compiler-errors', 'compiler-overview'] },
    { id: 'ecosystem', label: 'Ecosystem & Design', slugs: ['ecosystem', 'philosophy'] },
  ],
  pt: [
    { id: 'start', label: 'Primeiros passos', slugs: ['installation', 'getting-started', 'project-structure', 'troubleshooting'] },
    { id: 'lang', label: 'Guia da linguagem', slugs: ['variables-and-types', 'functions-and-control-flow', 'structs-and-enums', 'modules-and-imports', 'operators'] },
    { id: 'safety', label: 'Segurança contra null e posse', slugs: ['null-safety-and-ownership', 'ownership-and-borrowing'] },
    { id: 'stdlib', label: 'Biblioteca padrão', slugs: ['stdlib', 'collections', 'text-and-data', 'memory-and-os', 'networking-and-concurrency'] },
    { id: 'tooling', label: 'Projeto e ferramentas', slugs: ['manifest', 'testing', 'cli-reference'] },
    { id: 'compiler', label: 'Compilador e erros', slugs: ['compiler-errors', 'compiler-overview'] },
    { id: 'ecosystem', label: 'Ecossistema e design', slugs: ['ecosystem', 'philosophy'] },
  ],
  es: [
    { id: 'start', label: 'Primeros pasos', slugs: ['installation', 'getting-started', 'project-structure', 'troubleshooting'] },
    { id: 'lang', label: 'Guía del lenguaje', slugs: ['variables-and-types', 'functions-and-control-flow', 'structs-and-enums', 'modules-and-imports', 'operators'] },
    { id: 'safety', label: 'Seguridad contra null y propiedad', slugs: ['null-safety-and-ownership', 'ownership-and-borrowing'] },
    { id: 'stdlib', label: 'Biblioteca estándar', slugs: ['stdlib', 'collections', 'text-and-data', 'memory-and-os', 'networking-and-concurrency'] },
    { id: 'tooling', label: 'Proyecto y herramientas', slugs: ['manifest', 'testing', 'cli-reference'] },
    { id: 'compiler', label: 'Compilador y errores', slugs: ['compiler-errors', 'compiler-overview'] },
    { id: 'ecosystem', label: 'Ecosistema y diseño', slugs: ['ecosystem', 'philosophy'] },
  ],
  de: [
    { id: 'start', label: 'Erste Schritte', slugs: ['installation', 'getting-started', 'project-structure', 'troubleshooting'] },
    { id: 'lang', label: 'Sprachhandbuch', slugs: ['variables-and-types', 'functions-and-control-flow', 'structs-and-enums', 'modules-and-imports', 'operators'] },
    { id: 'safety', label: 'Null-Sicherheit & Besitz', slugs: ['null-safety-and-ownership', 'ownership-and-borrowing'] },
    { id: 'stdlib', label: 'Standardbibliothek', slugs: ['stdlib', 'collections', 'text-and-data', 'memory-and-os', 'networking-and-concurrency'] },
    { id: 'tooling', label: 'Projekt & Werkzeuge', slugs: ['manifest', 'testing', 'cli-reference'] },
    { id: 'compiler', label: 'Compiler & Fehler', slugs: ['compiler-errors', 'compiler-overview'] },
    { id: 'ecosystem', label: 'Ökosystem & Design', slugs: ['ecosystem', 'philosophy'] },
  ],
  fr: [
    { id: 'start', label: 'Premiers pas', slugs: ['installation', 'getting-started', 'project-structure', 'troubleshooting'] },
    { id: 'lang', label: 'Guide du langage', slugs: ['variables-and-types', 'functions-and-control-flow', 'structs-and-enums', 'modules-and-imports', 'operators'] },
    { id: 'safety', label: 'Sûreté null et possession', slugs: ['null-safety-and-ownership', 'ownership-and-borrowing'] },
    { id: 'stdlib', label: 'Bibliothèque standard', slugs: ['stdlib', 'collections', 'text-and-data', 'memory-and-os', 'networking-and-concurrency'] },
    { id: 'tooling', label: 'Projet et outils', slugs: ['manifest', 'testing', 'cli-reference'] },
    { id: 'compiler', label: 'Compilateur et erreurs', slugs: ['compiler-errors', 'compiler-overview'] },
    { id: 'ecosystem', label: 'Écosystème et conception', slugs: ['ecosystem', 'philosophy'] },
  ],
};

export const ui = {
  en: {
    navInstall: 'Install',
    navDocs: 'Docs',
    navPlayground: 'Playground',
    language: 'Language',

    heroTitle: 'Sibe',
    heroTagline: 'Simple to write. Fast to run.',
    getStarted: 'Get started',
    readDocs: 'Read the docs',

    installTitle: 'Install Sibe',
    installStep: 'When you finish the installation of Sibe, check your version with:',
    versionLabel: 'Version',
    moreOptions: 'More installation options',

    buildTitle: 'What can you create?',
    buildItems: [
      {
        title: 'Command Line',
        body: 'Build small tools and command-line programs for everyday tasks.',
        cta: 'Get started',
        href: '/getting-started',
      },
      {
        title: 'Servers & Networking',
        body: 'Create network services designed to handle work efficiently.',
        cta: 'Read the docs',
        href: '/docs/networking-and-concurrency',
      },
      {
        title: 'Native Applications',
        body: 'Build native software for desktop and other platforms.',
        cta: 'Open playground',
        href: '/playground',
      },
    ],
    approachTitle: 'A closer look',
    approachItems: [
      {
        title: 'Simple',
        body: "A straightforward syntax that lets you focus on what you're building.",
      },
      {
        title: 'Secure',
        body: 'Catch mistakes early and write code with confidence.',
      },
      {
        title: 'Fast',
        body: 'Native performance without unnecessary overhead.',
      },
    ],
    ecosystemTitle: 'Everything you need to get started',
    ecosystemItems: [
      {
        title: 'Compiler',
        body: 'Turn your Sibe programs into native executables.',
      },
      {
        title: 'Standard Library',
        body: 'Useful functionality to help you build your programs.',
      },
      {
        title: 'Editor Support',
        body: 'Tools to make writing Sibe a little easier.',
      },
    ],
    diveTitle: 'Ready to try Sibe?',
    diveItems: [
      {
        title: 'Documentation',
        body: 'Learn the language, explore its features, and find your way around the standard library.',
        cta: 'Read the docs',
        href: '/docs/getting-started',
        primary: true,
      },
      {
        title: 'Browser Playground',
        body: 'Want to experiment? Write some code and see what happens, right from your browser.',
        cta: 'Open playground',
        href: '/playground',
        primary: false,
      },
    ],

    footerDocs: 'Documentation',
    footerDocLinks: {
      gettingStarted: 'Getting Started',
      languageGuide: 'Language Guide',
      projectTooling: 'Project & Tooling',
      stdlib: 'Standard Library',
    },
    footerEcosystem: 'Ecosystem',
    footerEcoLinks: {
      install: 'Install',
      playground: 'Playground',
      vscode: 'VS Code Extension',
      releases: 'Releases',
    },
    footerCommunity: 'Community',
    footerSigBefore: 'Sibe is open-source software under the ',
    footerSigLicense: 'MIT License',
    footerSigMid: '. Found a bug? ',
    footerSigIssue: 'File an issue!',
    releases: 'Releases',

    homeTitle: 'The Sibe Programming Language',
    homeDescription: 'Sibe is simple, secure, and fast.',
  },
  pt: {
    navInstall: 'Instalar',
    navDocs: 'Docs',
    navPlayground: 'Playground',
    language: 'Idioma',

    heroTitle: 'Sibe',
    heroTagline: 'Simples de escrever. Rápida para rodar.',
    getStarted: 'Primeiros passos',
    readDocs: 'Ler a documentação',

    installTitle: 'Instalar a Sibe',
    installStep: 'Quando terminar a instalação da Sibe, verifique sua versão com:',
    versionLabel: 'Versão',
    moreOptions: 'Mais opções de instalação',

    buildTitle: 'O que você pode criar?',
    buildItems: [
      {
        title: 'Linha de Comando',
        body: 'Crie pequenas ferramentas e programas de terminal para o dia a dia.',
        cta: 'Primeiros passos',
        href: '/getting-started',
      },
      {
        title: 'Servidores e Rede',
        body: 'Desenvolva serviços de rede projetados para lidar com trabalho com eficiência.',
        cta: 'Ler a documentação',
        href: '/docs/networking-and-concurrency',
      },
      {
        title: 'Aplicações Nativas',
        body: 'Construa softwares nativos para desktop e outras plataformas.',
        cta: 'Abrir playground',
        href: '/playground',
      },
    ],
    approachTitle: 'Um olhar mais de perto',
    approachItems: [
      {
        title: 'Simples',
        body: 'Uma sintaxe direta que deixa você focar no que está construindo.',
      },
      {
        title: 'Segura',
        body: 'Pegue erros cedo e escreva código com confiança.',
      },
      {
        title: 'Rápida',
        body: 'Desempenho nativo sem sobrecarga desnecessária.',
      },
    ],
    ecosystemTitle: 'Tudo o que você precisa para começar',
    ecosystemItems: [
      {
        title: 'Compilador',
        body: 'Transforme seus programas Sibe em executáveis nativos.',
      },
      {
        title: 'Biblioteca Padrão',
        body: 'Funcionalidades úteis para ajudar você a construir seus programas.',
      },
      {
        title: 'Suporte a Editores',
        body: 'Ferramentas para tornar a escrita em Sibe mais prática.',
      },
    ],
    diveTitle: 'Pronto para testar a Sibe?',
    diveItems: [
      {
        title: 'Documentação',
        body: 'Aprenda a linguagem, explore seus recursos e conheça a biblioteca padrão.',
        cta: 'Ler a documentação',
        href: '/docs/getting-started',
        primary: true,
      },
      {
        title: 'Playground no Navegador',
        body: 'Quer experimentar? Escreva algum código e veja o que acontece direto no navegador.',
        cta: 'Abrir playground',
        href: '/playground',
        primary: false,
      },
    ],

    footerDocs: 'Documentação',
    footerDocLinks: {
      gettingStarted: 'Primeiros Passos',
      languageGuide: 'Guia da Linguagem',
      projectTooling: 'Projeto e Ferramentas',
      stdlib: 'Biblioteca Padrão',
    },
    footerEcosystem: 'Ecossistema',
    footerEcoLinks: {
      install: 'Instalar',
      playground: 'Playground',
      vscode: 'Extensão VS Code',
      releases: 'Releases',
    },
    footerCommunity: 'Comunidade',
    footerSigBefore: 'Sibe é um software de código aberto sob a ',
    footerSigLicense: 'Licença MIT',
    footerSigMid: '. Encontrou um bug? ',
    footerSigIssue: 'Abra uma issue!',
    releases: 'Releases',

    homeTitle: 'A Linguagem de Programação Sibe',
    homeDescription: 'Sibe é simples, segura e rápida.',
  },
  es: {
    navInstall: 'Instalar',
    navDocs: 'Docs',
    navPlayground: 'Playground',
    language: 'Idioma',

    heroTitle: 'Sibe',
    heroTagline: 'Simple de escribir. Rápida para ejecutar.',
    getStarted: 'Comenzar',
    readDocs: 'Leer la documentación',

    installTitle: 'Instalar Sibe',
    installStep: 'Cuando termines la instalación de Sibe, verifica tu versión con:',
    versionLabel: 'Versión',
    moreOptions: 'Más opciones de instalación',

    buildTitle: '¿Qué puedes crear?',
    buildItems: [
      {
        title: 'Línea de Comandos',
        body: 'Crea pequeñas herramientas y programas de consola para tareas diarias.',
        cta: 'Comenzar',
        href: '/getting-started',
      },
      {
        title: 'Servidores y Red',
        body: 'Crea servicios de red diseñados para trabajar de forma eficiente.',
        cta: 'Leer la documentación',
        href: '/docs/networking-and-concurrency',
      },
      {
        title: 'Aplicaciones Nativas',
        body: 'Desarrolla software nativo para escritorio y otras plataformas.',
        cta: 'Abrir playground',
        href: '/playground',
      },
    ],
    approachTitle: 'Más de cerca',
    approachItems: [
      {
        title: 'Simple',
        body: 'Una sintaxis directa que te permite concentrarte en lo que construyes.',
      },
      {
        title: 'Segura',
        body: 'Detecta errores temprano y escribe código con confianza.',
      },
      {
        title: 'Rápida',
        body: 'Rendimiento nativo sin sobrecarga innecesaria.',
      },
    ],
    ecosystemTitle: 'Todo lo que necesitas para empezar',
    ecosystemItems: [
      {
        title: 'Compilador',
        body: 'Convierte tus programas Sibe en ejecutables nativos.',
      },
      {
        title: 'Biblioteca Estándar',
        body: 'Funcionalidades útiles para ayudarte a construir tus programas.',
      },
      {
        title: 'Soporte en Editores',
        body: 'Herramientas para hacer más cómoda la escritura en Sibe.',
      },
    ],
    diveTitle: '¿Listo para probar Sibe?',
    diveItems: [
      {
        title: 'Documentación',
        body: 'Aprende el lenguaje, explora sus características y recorre la biblioteca estándar.',
        cta: 'Leer la documentación',
        href: '/docs/getting-started',
        primary: true,
      },
      {
        title: 'Playground en el Navegador',
        body: '¿Quieres experimentar? Escribe código y observa el resultado directo en tu navegador.',
        cta: 'Abrir playground',
        href: '/playground',
        primary: false,
      },
    ],

    footerDocs: 'Documentación',
    footerDocLinks: {
      gettingStarted: 'Primeros Pasos',
      languageGuide: 'Guía del Lenguaje',
      projectTooling: 'Proyecto y Herramientas',
      stdlib: 'Biblioteca Estándar',
    },
    footerEcosystem: 'Ecosistema',
    footerEcoLinks: {
      install: 'Instalar',
      playground: 'Playground',
      vscode: 'Extensión VS Code',
      releases: 'Lanzamientos',
    },
    footerCommunity: 'Comunidad',
    footerSigBefore: 'Sibe es software de código abierto bajo la ',
    footerSigLicense: 'Licencia MIT',
    footerSigMid: '. ¿Encontraste un error? ',
    footerSigIssue: '¡Reporta un problema!',
    releases: 'Lanzamientos',

    homeTitle: 'El Lenguaje de Programación Sibe',
    homeDescription: 'Sibe es simple, seguro y rápido.',
  },
  de: {
    navInstall: 'Installieren',
    navDocs: 'Doku',
    navPlayground: 'Playground',
    language: 'Sprache',

    heroTitle: 'Sibe',
    heroTagline: 'Einfach zu schreiben. Schnell auszuführen.',
    getStarted: 'Erste Schritte',
    readDocs: 'Dokumentation lesen',

    installTitle: 'Sibe installieren',
    installStep: 'Prüfe nach der Installation von Sibe deine Version mit:',
    versionLabel: 'Version',
    moreOptions: 'Weitere Installationsoptionen',

    buildTitle: 'Was kannst du erstellen?',
    buildItems: [
      {
        title: 'Kommandozeile',
        body: 'Kleine Werkzeuge und Kommandozeilenprogramme für den Alltag bauen.',
        cta: 'Erste Schritte',
        href: '/getting-started',
      },
      {
        title: 'Server & Netzwerk',
        body: 'Netzwerkdienste entwickeln, die Arbeit effizient verarbeiten.',
        cta: 'Dokumentation lesen',
        href: '/docs/networking-and-concurrency',
      },
      {
        title: 'Native Anwendungen',
        body: 'Native Software für Desktop und weitere Plattformen erstellen.',
        cta: 'Playground öffnen',
        href: '/playground',
      },
    ],
    approachTitle: 'Genauer betrachtet',
    approachItems: [
      {
        title: 'Einfach',
        body: 'Eine klare Syntax, mit der du dich auf das Wesentliche konzentrierst.',
      },
      {
        title: 'Sicher',
        body: 'Fehler früh erkennen und Code mit Vertrauen schreiben.',
      },
      {
        title: 'Schnell',
        body: 'Native Leistung ohne unnötigen Ballast.',
      },
    ],
    ecosystemTitle: 'Alles für den Einstieg',
    ecosystemItems: [
      {
        title: 'Compiler',
        body: 'Macht aus deinen Sibe-Programmen native ausführbare Dateien.',
      },
      {
        title: 'Standardbibliothek',
        body: 'Nützliche Funktionen, die dir beim Entwickeln deiner Programme helfen.',
      },
      {
        title: 'Editor-Unterstützung',
        body: 'Werkzeuge, die das Schreiben von Sibe ein Stück leichter machen.',
      },
    ],
    diveTitle: 'Bereit für Sibe?',
    diveItems: [
      {
        title: 'Dokumentation',
        body: 'Lerne die Sprache kennen, entdecke ihre Features und die Standardbibliothek.',
        cta: 'Dokumentation lesen',
        href: '/docs/getting-started',
        primary: true,
      },
      {
        title: 'Browser-Playground',
        body: 'Möchtest du experimentieren? Schreib Code und sieh direkt im Browser, was passiert.',
        cta: 'Playground öffnen',
        href: '/playground',
        primary: false,
      },
    ],

    footerDocs: 'Dokumentation',
    footerDocLinks: {
      gettingStarted: 'Erste Schritte',
      languageGuide: 'Sprachhandbuch',
      projectTooling: 'Projekt & Werkzeuge',
      stdlib: 'Standardbibliothek',
    },
    footerEcosystem: 'Ökosystem',
    footerEcoLinks: {
      install: 'Installieren',
      playground: 'Playground',
      vscode: 'VS Code-Erweiterung',
      releases: 'Releases',
    },
    footerCommunity: 'Community',
    footerSigBefore: 'Sibe ist Open-Source-Software unter der ',
    footerSigLicense: 'MIT-Lizenz',
    footerSigMid: '. Fehler gefunden? ',
    footerSigIssue: 'Problem melden!',
    releases: 'Releases',

    homeTitle: 'Die Programmiersprache Sibe',
    homeDescription: 'Sibe ist einfach, sicher und schnell.',
  },
  fr: {
    navInstall: 'Installer',
    navDocs: 'Docs',
    navPlayground: 'Playground',
    language: 'Langue',

    heroTitle: 'Sibe',
    heroTagline: 'Simple à écrire. Rapide à exécuter.',
    getStarted: 'Commencer',
    readDocs: 'Lire la documentation',

    installTitle: 'Installer Sibe',
    installStep: 'Une fois l’installation de Sibe terminée, vérifiez votre version avec :',
    versionLabel: 'Version',
    moreOptions: 'Plus d’options d’installation',

    buildTitle: 'Que pouvez-vous créer ?',
    buildItems: [
      {
        title: 'Ligne de commande',
        body: 'Créez de petits outils et programmes en ligne de commande pour le quotidien.',
        cta: 'Commencer',
        href: '/getting-started',
      },
      {
        title: 'Serveurs & Réseau',
        body: 'Développez des services réseau conçus pour traiter le travail efficacement.',
        cta: 'Lire la documentation',
        href: '/docs/networking-and-concurrency',
      },
      {
        title: 'Applications Natives',
        body: 'Construisez des logiciels natifs pour le bureau et d’autres plateformes.',
        cta: 'Ouvrir le playground',
        href: '/playground',
      },
    ],
    approachTitle: 'De plus près',
    approachItems: [
      {
        title: 'Simple',
        body: 'Une syntaxe directe qui vous laisse vous concentrer sur ce que vous construisez.',
      },
      {
        title: 'Sûr',
        body: 'Repérez les erreurs tôt et écrivez du code avec confiance.',
      },
      {
        title: 'Rapide',
        body: 'Des performances natives sans surcharge inutile.',
      },
    ],
    ecosystemTitle: 'Tout ce qu’il faut pour démarrer',
    ecosystemItems: [
      {
        title: 'Compilateur',
        body: 'Transformez vos programmes Sibe en exécutables natifs.',
      },
      {
        title: 'Bibliothèque Standard',
        body: 'Des fonctionnalités utiles pour vous aider à écrire vos programmes.',
      },
      {
        title: 'Support Éditeur',
        body: 'Des outils pour rendre l’écriture en Sibe plus agréable.',
      },
    ],
    diveTitle: 'Prêt à essayer Sibe ?',
    diveItems: [
      {
        title: 'Documentation',
        body: 'Apprenez le langage, explorez ses fonctionnalités et parcourez la bibliothèque standard.',
        cta: 'Lire la documentation',
        href: '/docs/getting-started',
        primary: true,
      },
      {
        title: 'Playground en ligne',
        body: 'Envie d’expérimenter ? Écrivez du code et voyez le résultat directement dans votre navigateur.',
        cta: 'Ouvrir le playground',
        href: '/playground',
        primary: false,
      },
    ],

    footerDocs: 'Documentation',
    footerDocLinks: {
      gettingStarted: 'Premiers Pas',
      languageGuide: 'Guide du Langage',
      projectTooling: 'Projet & Outils',
      stdlib: 'Bibliothèque Standard',
    },
    footerEcosystem: 'Écosystème',
    footerEcoLinks: {
      install: 'Installer',
      playground: 'Playground',
      vscode: 'Extension VS Code',
      releases: 'Versions',
    },
    footerCommunity: 'Communauté',
    footerSigBefore: 'Sibe est un logiciel open source sous ',
    footerSigLicense: 'Licence MIT',
    footerSigMid: '. Un bug trouvé ? ',
    footerSigIssue: 'Signaler un problème !',
    releases: 'Versions',

    homeTitle: 'Le Langage de Programmation Sibe',
    homeDescription: 'Sibe est simple, sûr et rapide.',
  },
} as const;
