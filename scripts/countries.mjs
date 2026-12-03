/*
 * Gera data/countries.json — lista de paises com o nome no idioma de origem.
 *
 * O nome nativo vem do ICU do Node (Intl.DisplayNames) usando o locale
 * principal de cada pais; o nome em portugues e o codigo ficam para busca.
 *
 * Uso: node scripts/countries.mjs
 */
import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

/** ISO2 -> locale principal do pais (idioma de origem). */
const LOCALE_BY_COUNTRY = {
  AF: 'af', AX: 'sv', AL: 'sq', DZ: 'ar', AS: 'sm', AD: 'ca', AO: 'pt', AI: 'en',
  AQ: 'es', AG: 'en', AR: 'es', AM: 'hy', AW: 'nl', AU: 'en', AT: 'de', AZ: 'az',
  BS: 'en', BH: 'ar', BD: 'bn', BB: 'en', BY: 'be', BE: 'nl', BZ: 'en', BJ: 'fr',
  BM: 'en', BO: 'es', BQ: 'nl', BA: 'bs', BW: 'en', BV: 'no', BR: 'pt', IO: 'en',
  BN: 'ms', BG: 'bg', BF: 'fr', BI: 'rn', CV: 'pt', KH: 'km', CM: 'fr', CA: 'en',
  KY: 'en', CF: 'fr', TD: 'fr', CL: 'es', CN: 'zh', CX: 'en', CC: 'en', CO: 'es',
  KM: 'fr', CG: 'fr', CD: 'fr', CK: 'en', CR: 'es', CI: 'fr', HR: 'hr', CU: 'es',
  CW: 'nl', CY: 'el', CZ: 'cs', DK: 'da', DJ: 'fr', DM: 'en', DO: 'es', EC: 'es',
  EG: 'ar', SV: 'es', GQ: 'es', ER: 'ti', EE: 'et', SZ: 'es', ET: 'am', FK: 'en',
  FO: 'fo', FJ: 'fj', FI: 'fi', FR: 'fr', GF: 'fr', PF: 'fr', TF: 'fr', GA: 'fr',
  GM: 'en', GE: 'ka', DE: 'de', GH: 'en', GI: 'en', GR: 'el', GL: 'kl', GD: 'en',
  GP: 'fr', GU: 'en', GT: 'es', GG: 'en', GN: 'fr', GW: 'pt', GY: 'en', HT: 'fr',
  HM: 'en', VA: 'it', HN: 'es', HK: 'zh', HU: 'hu', IS: 'is', IN: 'hi', ID: 'id',
  IR: 'fa', IQ: 'ar', IE: 'ga', IM: 'en', IL: 'he', IT: 'it', JM: 'en', JP: 'ja',
  JE: 'en', JO: 'ar', KZ: 'kk', KE: 'sw', KI: 'en', KP: 'ko', KR: 'ko', KW: 'ar',
  KG: 'ky', LA: 'lo', LV: 'lv', LB: 'ar', LS: 'st', LR: 'en', LY: 'ar', LI: 'de',
  LT: 'lt', LU: 'lb', MO: 'zh', MG: 'mg', MW: 'en', MY: 'ms', MV: 'dv', ML: 'fr',
  MT: 'mt', MH: 'en', MQ: 'fr', MR: 'ar', MU: 'en', YT: 'fr', MX: 'es', FM: 'en',
  MD: 'ro', MC: 'fr', MN: 'mn', ME: 'sr', MS: 'en', MA: 'ar', MZ: 'pt', MM: 'my',
  NA: 'en', NR: 'na', NP: 'ne', NL: 'nl', NC: 'fr', NZ: 'en', NI: 'es', NE: 'fr',
  NG: 'en', NU: 'en', NF: 'en', MK: 'mk', MP: 'ko', NO: 'no', OM: 'ar', PK: 'ur',
  PW: 'na', PA: 'es', PG: 'en', PY: 'es', PE: 'es', PH: 'en', PN: 'en', PL: 'pl',
  PT: 'pt', PR: 'es', QA: 'ar', RE: 'fr', RO: 'ro', RU: 'ru', RW: 'rw', BL: 'fr',
  SH: 'en', KN: 'kn', LC: 'en', MF: 'fr', PM: 'fr', VC: 'en', WS: 'sm', SM: 'it',
  ST: 'pt', SA: 'ar', SN: 'fr', RS: 'sr', SC: 'en', SL: 'en', SG: 'zh', SX: 'nl',
  SK: 'sk', SI: 'sl', SB: 'en', SO: 'so', ZA: 'en', GS: 'en', SS: 'en', ES: 'es',
  LK: 'si', SD: 'ar', SR: 'nl', SE: 'sv', CH: 'de', SY: 'ar', TW: 'zh', TJ: 'tg',
  TZ: 'sw', TH: 'th', TL: 'pt', TG: 'fr', TK: 'en', TO: 'en', TT: 'en', TN: 'ar',
  TR: 'tr', TM: 'tk', TC: 'en', TV: 'tu', UG: 'en', UA: 'uk', AE: 'ar', GB: 'en',
  US: 'en', UM: 'en', UY: 'es', UZ: 'uz', VU: 'bi', VE: 'es', VN: 'vi', VG: 'en',
  VI: 'en', WF: 'fr', EH: 'ar', YE: 'ar', ZM: 'en', ZW: 'en'
};

const codes = Object.keys(LOCALE_BY_COUNTRY).sort();

function flagOf(code) {
  return String.fromCodePoint(...Array.from(code).map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
}

const pt = new Intl.DisplayNames(['pt-BR'], { type: 'region' });
const en = new Intl.DisplayNames(['en'], { type: 'region' });

const countries = codes.map((code) => {
  const locale = LOCALE_BY_COUNTRY[code];
  let native = code;
  try {
    native = new Intl.DisplayNames([locale], { type: 'region' }).of(code) || code;
  } catch (e) {
    native = en.of(code) || code;
  }
  return {
    code: code,
    flag: flagOf(code),
    name: native,
    locale: locale,
    pt: pt.of(code) || native,
    en: en.of(code) || native
  };
});

const out = join(ROOT, 'data', 'countries.json');
writeFileSync(out, JSON.stringify(countries, null, 0));
console.log('countries ->', out, '|', countries.length, 'paises');