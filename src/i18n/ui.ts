import { defaultLocale, locales } from './locales.mjs';

export type Locale = 'cs' | 'en';
export { defaultLocale, locales };

/** Address of the web app. */
export const APP_URL = 'https://app.gotrasio.cz';
export const SUPPORT_EMAIL = 'support@pandasoft.cz';

/** Name of each language in that language, for the language switch. */
export const localeNames: Record<Locale, string> = {
  cs: 'Čeština',
  en: 'English',
};

/**
 * UI texts of the site. Long texts (guide, legal pages) are Markdown in
 * src/content/. Every language must have the same keys as Czech.
 */
const cs = {
  'site.description':
    'Trasio — plánuj výlety na jeden i více dní, s poznámkami, místy po cestě a spojením tam i zpět. Sbírej navštívená místa.',
  'site.tagline': 'plánuji · archivuji · sdílej',
  'nav.features': 'Co umí',
  'nav.guide': 'Návod',
  'nav.licenses': 'Licence',
  'nav.open': 'Otevřít Trasio',
  'nav.menu': 'Menu',
  'nav.language': 'Jazyk',
  'footer.product': 'Produkt',
  'footer.legal': 'Právní informace',
  'footer.terms': 'Podmínky užívání',
  'footer.privacy': 'Ochrana osobních údajů',
  'footer.cookies': 'Cookies',
  'footer.licenses': 'Licence a zdroje dat',
  'footer.mapData': 'Mapová data © přispěvatelé OpenStreetMap',
  'footer.rights': 'Trasio',

  'home.title': 'Trasio — plánování výletů',
  'home.hero.eyebrow': 'Plánovač výletů pro Česko',
  'home.hero.title': 'Naplánuj si celý výlet. I na víc dní.',
  'home.hero.lead':
    'V Trasiu poskládáš výlet na jeden den i na celý týden: trasu po dnech a etapách, poznámky k bodům, místa po cestě a spojení tam i zpět. Pak ho projdeš a uložíš do archivu.',
  'home.hero.cta': 'Otevřít Trasio',
  'home.hero.secondary': 'Co Trasio umí',
  'beta.label': 'Beta program',
  'zoom.close': 'Zavřít (Esc)',
  'zoom.zoom': 'Přiblížit',
  'zoom.error': 'Obrázek se nepodařilo načíst.',
  'beta.title': 'Aplikace pro Android a hodinky Garmin jsou v beta programu',
  'beta.text': 'Do Google Play a Connect IQ Store je přidáme po skončení beta programu. Chceš je vyzkoušet už teď? Napiš nám a přidáme tě.',
  'beta.subject': 'Chci se přidat do beta programu Trasia',
  'home.hero.note': 'Zdarma na webu a v aplikaci pro Android. Mapa, spojení a místa pokrývají jen Českou republiku.',

  'home.mcp.badge': 'Nové · MCP konektor',
  'home.mcp.title': 'Naplánuj výlet s AI asistentem',

  'home.hero.clip': 'Plánování výletu v Trasiu: body trasy na mapě, trasa po cestách a název výletu jedním klikem',
  'home.features.title': 'Co Trasio umí',
  'home.features.lead': 'Plánování, doprava a místa v jedné aplikaci. Každá funkce má svou stránku s krátkým videem.',
  'home.road.badge': 'Android a hodinky Garmin',
  'home.road.title': 'Na výletě v telefonu i na zápěstí',
  'home.road.text': 'Aplikace pro Android má výlety, místa, mapu i spojení a funguje i tam, kde není signál. Výlet pošle do hodinek Garmin, takže telefon může zůstat v kapse.',
  'home.road.b1': 'Offline turistická mapa.',
  'home.road.b2': 'Záznam trasy přes GPS telefonu nebo hodinek.',
  'home.road.b3': 'V hodinkách turistická mapa s reliéfem, navigace po trase, spojení a odjezdy.',
  'home.road.android': 'Aplikace pro Android',
  'home.road.watch': 'Trasio v hodinkách',
  'home.road.altPhone': 'Aplikace pro Android bez signálu: offline mapa a trasa výletu',
  'home.road.altWatch': 'Hodinky Garmin s turistickou mapou Trasia a trasou',
  'home.mcp.short': 'Připoj Trasio do Clauda, ChatGPT nebo jiného asistenta. Navrhne a uloží plán výletu, najde spojení a prohledá tvoje výlety.',
  'home.mcp.more': 'Víc o AI asistentovi',
  'home.open.short': 'Jízdní řády, mapa i výšková data pocházejí z otevřených zdrojů a Trasio stojí na svobodném softwaru. Naši turistickou mapu Czech Tourist Map vydáváme jako open source.',

  'home.open.title': 'Postaveno na otevřených datech',
  'home.open.map.link': 'Czech Tourist Map',
  'home.open.motis.link': 'MOTIS',
  'home.open.link': 'Licence a zdroje dat',

  'home.cta.title': 'Kam vyrazíš o víkendu?',
  'home.cta.text': 'Naplánuj první výlet. Hledání spojení a mapa fungují i bez přihlášení.',

  'guide.title': 'Návod',
  'guide.lead': 'Jak Trasio používat: od prvního spojení po archiv výletů.',
  'guide.contents': 'Obsah návodu',
  'guide.back': 'Zpět na návod',
  'guide.prev': 'Předchozí',
  'guide.next': 'Další',
  'guide.copy': 'Kopírovat',
  'guide.copied': 'Zkopírováno',

  'features.title': 'Co Trasio umí',
  'features.lead': 'Každá funkce na jedné stránce: k čemu je a jak vypadá. Postup krok za krokem najdeš v návodu.',
  'features.more': 'Víc o funkci',
  'features.howto': 'Jak na to',
  'features.howtoText': 'Postup krok za krokem je v návodu:',
  'features.others': 'Další funkce',
  'features.all': 'Všechny funkce',
  'features.group.plan': 'Plánování výletu',
  'features.group.transport': 'Doprava',
  'features.group.trip': 'Na cestě',
  'features.group.share': 'Sdílení a tvoje data',

  'licenses.title': 'Licence a zdroje dat',
  'licenses.lead':
    'Trasio stojí na otevřených datech a svobodném softwaru. Tady je přehled zdrojů a jejich licencí.',
  'licenses.data': 'Data',
  'licenses.software': 'Software',
  'licenses.fonts': 'Písma a ikony',
  'licenses.name': 'Název',
  'licenses.use': 'K čemu',
  'licenses.license': 'Licence',

  'legal.draft': 'Návrh nové verze. Zatím neplatí.',
  'legal.validFrom': 'Platné od',
  'legal.changes': 'Co se mění oproti předchozí verzi',
  'legal.versions': 'Všechny verze',
  'legal.current': 'platná',
  'legal.upcoming': 'návrh',
  'legal.old': 'Tato verze už neplatí.',
  'legal.toCurrent': 'Platné znění',
  'legal.permalink': 'Trvalý odkaz na tuto verzi',

  'notFound.title': 'Stránka nenalezena',
  'notFound.text': 'Tahle cesta nikam nevede. Zkus to z úvodní stránky.',
  'notFound.home': 'Na úvodní stránku',
  'skip': 'Přeskočit na obsah',
};

export type UiKey = keyof typeof cs;

const en: Record<UiKey, string> = {
  'site.description':
    'Trasio — plan one-day and multi-day trips with notes, places along the way and journeys there and back. Collect the places you visit.',
  'site.tagline': 'plan · archive · share',
  'nav.features': 'Features',
  'nav.guide': 'Guide',
  'nav.licenses': 'Licenses',
  'nav.open': 'Open Trasio',
  'nav.menu': 'Menu',
  'nav.language': 'Language',
  'footer.product': 'Product',
  'footer.legal': 'Legal',
  'footer.terms': 'Terms of use',
  'footer.privacy': 'Privacy policy',
  'footer.cookies': 'Cookies',
  'footer.licenses': 'Licenses and data sources',
  'footer.mapData': 'Map data © OpenStreetMap contributors',
  'footer.rights': 'Trasio',

  'home.title': 'Trasio — trip planning',
  'home.hero.eyebrow': 'Trip planner for Czechia',
  'home.hero.title': 'Plan your whole trip. Even for many days.',
  'home.hero.lead':
    'In Trasio you build a trip for one day or a whole week: the route by days and stages, notes on points, places along the way and journeys there and back. Then you walk it and keep it in your archive.',
  'home.hero.cta': 'Open Trasio',
  'home.hero.secondary': 'What Trasio does',
  'beta.label': 'Beta programme',
  'zoom.close': 'Close (Esc)',
  'zoom.zoom': 'Zoom',
  'zoom.error': 'The picture could not be loaded.',
  'beta.title': 'The Android app and the Garmin watch app are in a beta programme',
  'beta.text': 'We will add them to Google Play and the Connect IQ Store when the beta programme ends. Want to try them now? Write to us and we will add you.',
  'beta.subject': 'I want to join the Trasio beta programme',
  'home.hero.note': 'Free on the web and in the Android app. The map, journeys and places cover only the Czech Republic.',

  'home.mcp.badge': 'New · MCP connector',
  'home.mcp.title': 'Plan a trip with an AI assistant',

  'home.hero.clip': 'Planning a trip in Trasio: route points on the map, the route along paths and the trip name in one click',
  'home.features.title': 'What Trasio does',
  'home.features.lead': 'Planning, transport and places in one app. Every feature has its own page with a short clip.',
  'home.road.badge': 'Android and Garmin watches',
  'home.road.title': 'On the trip, on your phone and your wrist',
  'home.road.text': 'The Android app has trips, places, the map and journeys, and it works where there is no signal. It sends the trip to a Garmin watch, so your phone can stay in your pocket.',
  'home.road.b1': 'Offline hiking map.',
  'home.road.b2': 'Route recording with the GPS of the phone or the watch.',
  'home.road.b3': 'On the watch: a hiking map with relief, navigation along the route, journeys and departures.',
  'home.road.android': 'Android app',
  'home.road.watch': 'Trasio on your watch',
  'home.road.altPhone': 'The Android app without signal: offline map and the trip route',
  'home.road.altWatch': 'A Garmin watch with the Trasio hiking map and a route',
  'home.mcp.short': 'Connect Trasio to Claude, ChatGPT or another assistant. It plans and saves a trip, finds journeys and searches your trips.',
  'home.mcp.more': 'More about the AI assistant',
  'home.open.short': 'Timetables, the map and elevation data come from open sources, and Trasio is built on free software. Our hiking map, Czech Tourist Map, is open source.',

  'home.open.title': 'Built on open data',
  'home.open.map.link': 'Czech Tourist Map',
  'home.open.motis.link': 'MOTIS',
  'home.open.link': 'Licenses and data sources',

  'home.cta.title': 'Where will you go this weekend?',
  'home.cta.text': 'Plan your first trip. Journey search and the map also work without signing in.',

  'guide.title': 'Guide',
  'guide.lead': 'How to use Trasio: from your first journey to the trip archive.',
  'guide.contents': 'Guide contents',
  'guide.back': 'Back to the guide',
  'guide.prev': 'Previous',
  'guide.next': 'Next',
  'guide.copy': 'Copy',
  'guide.copied': 'Copied',

  'features.title': 'What Trasio does',
  'features.lead': 'Each feature on one page: what it is for and how it looks. The steps are in the guide.',
  'features.more': 'More about it',
  'features.howto': 'How to do it',
  'features.howtoText': 'The steps are in the guide:',
  'features.others': 'More features',
  'features.all': 'All features',
  'features.group.plan': 'Planning a trip',
  'features.group.transport': 'Public transport',
  'features.group.trip': 'On the way',
  'features.group.share': 'Sharing and your data',

  'licenses.title': 'Licenses and data sources',
  'licenses.lead':
    'Trasio is built on open data and free software. Here is a list of the sources and their licenses.',
  'licenses.data': 'Data',
  'licenses.software': 'Software',
  'licenses.fonts': 'Fonts and icons',
  'licenses.name': 'Name',
  'licenses.use': 'Used for',
  'licenses.license': 'License',

  'legal.draft': 'Draft of a new version. Not valid yet.',
  'legal.validFrom': 'Valid from',
  'legal.changes': 'What changed against the version before',
  'legal.versions': 'All versions',
  'legal.current': 'valid',
  'legal.upcoming': 'draft',
  'legal.old': 'This version is no longer valid.',
  'legal.toCurrent': 'Valid text',
  'legal.permalink': 'Permanent link to this version',

  'notFound.title': 'Page not found',
  'notFound.text': 'This path leads nowhere. Try the home page.',
  'notFound.home': 'Go to the home page',
  'skip': 'Skip to content',
};

const ui: Record<Locale, Record<UiKey, string>> = { cs, en };

/** Returns the text function for a language. */
export function useTranslations(lang: Locale) {
  return (key: UiKey) => ui[lang][key];
}

/** Path of a page in a language, for example localePath('en', 'guide/') → /en/guide/. */
export function localePath(lang: Locale, path = ''): string {
  return `/${lang}/${path.replace(/^\//, '')}`;
}

/** Same page in another language: replaces the first path segment. */
export function switchLocalePath(pathname: string, lang: Locale): string {
  const rest = pathname.split('/').slice(2).join('/');
  return localePath(lang, rest);
}

/** Static paths for pages that exist in every language. */
export function langPaths() {
  return (locales as Locale[]).map((lang) => ({ params: { lang } }));
}
