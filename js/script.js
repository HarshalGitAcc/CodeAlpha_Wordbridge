/**
 * Wordbridge - JavaScript Logic
 * Production-ready vanilla JavaScript implementation for CodeAlpha Task 1
 */

// ==========================================================================
// 1. Single Source of Truth for Supported Languages & BCP-47 Speech Tags
// ==========================================================================
const SUPPORTED_LANGUAGES = [
    { code: "ace", name: "Acehnese", bcp47: "ace-ID" },
    { code: "af-ZA", name: "Afrikaans", bcp47: "af-ZA" },
    { code: "ak", name: "Akan", bcp47: "ak-GH" },
    { code: "sq-AL", name: "Albanian", bcp47: "sq-AL" },
    { code: "am-ET", name: "Amharic", bcp47: "am-ET" },
    { code: "ar", name: "Arabic", bcp47: "ar-SA" },
    { code: "hy-AM", name: "Armenian", bcp47: "hy-AM" },
    { code: "as", name: "Assamese", bcp47: "as-IN" },
    { code: "ast", name: "Asturian", bcp47: "ast-ES" },
    { code: "ay", name: "Aymara", bcp47: "ay-BO" },
    { code: "az-AZ", name: "Azerbaijani", bcp47: "az-AZ" },
    { code: "bjs-BB", name: "Bajan", bcp47: "bjs-BB" },
    { code: "ban", name: "Balinese", bcp47: "ban-ID" },
    { code: "bm", name: "Bambara", bcp47: "bm-ML" },
    { code: "ba", name: "Bashkir", bcp47: "ba-RU" },
    { code: "eu-ES", name: "Basque", bcp47: "eu-ES" },
    { code: "be-BY", name: "Belarusian", bcp47: "be-BY" },
    { code: "bem-ZM", name: "Bemba", bcp47: "bem-ZM" },
    { code: "bn-IN", name: "Bengali", bcp47: "bn-IN" },
    { code: "bho", name: "Bhojpuri", bcp47: "bho-IN" },
    { code: "bi-VU", name: "Bislama", bcp47: "bi-VU" },
    { code: "bs-BA", name: "Bosnian", bcp47: "bs-BA" },
    { code: "br-FR", name: "Breton", bcp47: "br-FR" },
    { code: "bug", name: "Buginese", bcp47: "bug-ID" },
    { code: "bg-BG", name: "Bulgarian", bcp47: "bg-BG" },
    { code: "my-MM", name: "Burmese", bcp47: "my-MM" },
    { code: "ca-ES", name: "Catalan", bcp47: "ca-ES" },
    { code: "ceb-PH", name: "Cebuano", bcp47: "ceb-PH" },
    { code: "tzm", name: "Central Atlas Tamazight", bcp47: "tzm-MA" },
    { code: "ch-GU", name: "Chamorro", bcp47: "ch-GU" },
    { code: "chr", name: "Cherokee", bcp47: "chr-US" },
    { code: "ny-MW", name: "Chichewa", bcp47: "ny-MW" },
    { code: "yue", name: "Chinese (Cantonese)", bcp47: "zh-HK" },
    { code: "zh-HK", name: "Chinese (Hong Kong)", bcp47: "zh-HK" },
    { code: "zh", name: "Chinese (Simplified)", bcp47: "zh-CN" },
    { code: "zh-TW", name: "Chinese (Traditional)", bcp47: "zh-TW" },
    { code: "cv", name: "Chuvash", bcp47: "cv-RU" },
    { code: "zdj-KM", name: "Comorian (Ngazidja)", bcp47: "zdj-KM" },
    { code: "cop-EG", name: "Coptic", bcp47: "cop-EG" },
    { code: "kw", name: "Cornish", bcp47: "kw-GB" },
    { code: "co", name: "Corsican", bcp47: "co-FR" },
    { code: "aig-AG", name: "Creole English (Antigua and Barbuda)", bcp47: "en-AG" },
    { code: "bah-BS", name: "Creole English (Bahamas)", bcp47: "en-BS" },
    { code: "acf-LC", name: "Creole French (Saint Lucian)", bcp47: "fr-LC" },
    { code: "pov-GW", name: "Creole Portuguese (Upper Guinea)", bcp47: "pt-GW" },
    { code: "crh", name: "Crimean Tatar", bcp47: "crh-UA" },
    { code: "hr-HR", name: "Croatian", bcp47: "hr-HR" },
    { code: "cs-CZ", name: "Czech", bcp47: "cs-CZ" },
    { code: "da-DK", name: "Danish", bcp47: "da-DK" },
    { code: "dv-MV", name: "Dhivehi", bcp47: "dv-MV" },
    { code: "doi", name: "Dogri", bcp47: "doi-IN" },
    { code: "nl-NL", name: "Dutch", bcp47: "nl-NL" },
    { code: "nl-BE", name: "Dutch (Belgium)", bcp47: "nl-BE" },
    { code: "dz-BT", name: "Dzongkha", bcp47: "dz-BT" },
    { code: "en", name: "English", bcp47: "en-US" },
    { code: "en-AU", name: "English (Australia)", bcp47: "en-AU" },
    { code: "en-GB", name: "English (UK)", bcp47: "en-GB" },
    { code: "en-US", name: "English (US)", bcp47: "en-US" },
    { code: "eo-EU", name: "Esperanto", bcp47: "eo" },
    { code: "et-EE", name: "Estonian", bcp47: "et-EE" },
    { code: "ee", name: "Ewe", bcp47: "ee-GH" },
    { code: "fn-FNG", name: "Fanagalo", bcp47: "fn-ZA" },
    { code: "fo-FO", name: "Faroese", bcp47: "fo-FO" },
    { code: "fj", name: "Fijian", bcp47: "fj-FJ" },
    { code: "fil", name: "Filipino", bcp47: "fil-PH" },
    { code: "fi-FI", name: "Finnish", bcp47: "fi-FI" },
    { code: "fon", name: "Fon", bcp47: "fon-BJ" },
    { code: "fr", name: "French", bcp47: "fr-FR" },
    { code: "fr-BE", name: "French (Belgium)", bcp47: "fr-BE" },
    { code: "fr-CA", name: "French (Canada)", bcp47: "fr-CA" },
    { code: "fur", name: "Friulian", bcp47: "fur-IT" },
    { code: "ff", name: "Fulah", bcp47: "ff-SN" },
    { code: "gl-ES", name: "Galician", bcp47: "gl-ES" },
    { code: "ka-GE", name: "Georgian", bcp47: "ka-GE" },
    { code: "de", name: "German", bcp47: "de-DE" },
    { code: "de-AT", name: "German (Austria)", bcp47: "de-AT" },
    { code: "de-CH", name: "German (Switzerland)", bcp47: "de-CH" },
    { code: "el-GR", name: "Greek", bcp47: "el-GR" },
    { code: "grc-GR", name: "Greek (Classical)", bcp47: "grc-GR" },
    { code: "gn", name: "Guarani", bcp47: "gn-PY" },
    { code: "gu-IN", name: "Gujarati", bcp47: "gu-IN" },
    { code: "ht-HT", name: "Haitian Creole", bcp47: "ht-HT" },
    { code: "ha-NE", name: "Hausa", bcp47: "ha-NG" },
    { code: "haw-US", name: "Hawaiian", bcp47: "haw-US" },
    { code: "he-IL", name: "Hebrew", bcp47: "he-IL" },
    { code: "hil", name: "Hiligaynon", bcp47: "hil-PH" },
    { code: "hi", name: "Hindi", bcp47: "hi-IN" },
    { code: "hu-HU", name: "Hungarian", bcp47: "hu-HU" },
    { code: "is-IS", name: "Icelandic", bcp47: "is-IS" },
    { code: "ig", name: "Igbo", bcp47: "ig-NG" },
    { code: "ilo", name: "Ilocano", bcp47: "ilo-PH" },
    { code: "id-ID", name: "Indonesian", bcp47: "id-ID" },
    { code: "ga-IE", name: "Irish", bcp47: "ga-IE" },
    { code: "it-IT", name: "Italian", bcp47: "it-IT" },
    { code: "it-CH", name: "Italian (Switzerland)", bcp47: "it-CH" },
    { code: "jam-JM", name: "Jamaican Creole", bcp47: "en-JM" },
    { code: "ja", name: "Japanese", bcp47: "ja-JP" },
    { code: "jv-ID", name: "Javanese", bcp47: "jv-ID" },
    { code: "kea-CV", name: "Kabuverdianu", bcp47: "kea-CV" },
    { code: "kab-DZ", name: "Kabyle", bcp47: "kab-DZ" },
    { code: "kl-GL", name: "Kalaallisut (Greenlandic)", bcp47: "kl-GL" },
    { code: "kn-IN", name: "Kannada", bcp47: "kn-IN" },
    { code: "ks", name: "Kashmiri", bcp47: "ks-IN" },
    { code: "kk-KZ", name: "Kazakh", bcp47: "kk-KZ" },
    { code: "km-KM", name: "Khmer", bcp47: "km-KM" },
    { code: "ki", name: "Kikuyu", bcp47: "ki-KE" },
    { code: "rw-RW", name: "Kinyarwanda", bcp47: "rw-RW" },
    { code: "rn-BI", name: "Kirundi", bcp47: "rn-BI" },
    { code: "tlh", name: "Klingon", bcp47: "tlh" },
    { code: "kg", name: "Kongo", bcp47: "kg-CD" },
    { code: "ko-KR", name: "Korean", bcp47: "ko-KR" },
    { code: "ku-TR", name: "Kurdish (Kurmanji)", bcp47: "ku-TR" },
    { code: "ckb-IQ", name: "Kurdish (Sorani)", bcp47: "ckb-IQ" },
    { code: "ky-KG", name: "Kyrgyz", bcp47: "ky-KG" },
    { code: "lo-LA", name: "Lao", bcp47: "lo-LA" },
    { code: "la-VA", name: "Latin", bcp47: "la" },
    { code: "lv-LV", name: "Latvian", bcp47: "lv-LV" },
    { code: "li", name: "Limburgish", bcp47: "li-NL" },
    { code: "ln", name: "Lingala", bcp47: "ln-CD" },
    { code: "lt-LT", name: "Lithuanian", bcp47: "lt-LT" },
    { code: "lmo", name: "Lombard", bcp47: "lmo-IT" },
    { code: "nds", name: "Low German", bcp47: "nds-DE" },
    { code: "lua", name: "Luba-Lulua", bcp47: "lua-CD" },
    { code: "lg", name: "Luganda", bcp47: "lg-UG" },
    { code: "luo", name: "Luo", bcp47: "luo-KE" },
    { code: "lb-LU", name: "Luxembourgish", bcp47: "lb-LU" },
    { code: "mk-MK", name: "Macedonian", bcp47: "mk-MK" },
    { code: "mag", name: "Magahi", bcp47: "mag-IN" },
    { code: "mai", name: "Maithili", bcp47: "mai-IN" },
    { code: "mg-MG", name: "Malagasy", bcp47: "mg-MG" },
    { code: "ms-MY", name: "Malay", bcp47: "ms-MY" },
    { code: "ml-IN", name: "Malayalam", bcp47: "ml-IN" },
    { code: "mt-MT", name: "Maltese", bcp47: "mt-MT" },
    { code: "mni", name: "Manipuri (Meitei)", bcp47: "mni-IN" },
    { code: "gv-IM", name: "Manx Gaelic", bcp47: "gv-IM" },
    { code: "mi-NZ", name: "Maori", bcp47: "mi-NZ" },
    { code: "mr", name: "Marathi", bcp47: "mr-IN" },
    { code: "mh-MH", name: "Marshallese", bcp47: "mh-MH" },
    { code: "men-SL", name: "Mende", bcp47: "men-SL" },
    { code: "min", name: "Minangkabau", bcp47: "min-ID" },
    { code: "lus", name: "Mizo", bcp47: "lus-IN" },
    { code: "mn-MN", name: "Mongolian", bcp47: "mn-MN" },
    { code: "ne-NP", name: "Nepali", bcp47: "ne-NP" },
    { code: "niu-NU", name: "Niuean", bcp47: "niu-NU" },
    { code: "nso", name: "Northern Sotho", bcp47: "nso-ZA" },
    { code: "no-NO", name: "Norwegian", bcp47: "nb-NO" },
    { code: "nb", name: "Norwegian (Bokmal)", bcp47: "nb-NO" },
    { code: "nn", name: "Norwegian (Nynorsk)", bcp47: "nn-NO" },
    { code: "oc", name: "Occitan", bcp47: "oc-FR" },
    { code: "or", name: "Odia (Oriya)", bcp47: "or-IN" },
    { code: "om", name: "Oromo", bcp47: "om-ET" },
    { code: "pau-PW", name: "Palauan", bcp47: "pau-PW" },
    { code: "pam", name: "Pampanga", bcp47: "pam-PH" },
    { code: "pag", name: "Pangasinan", bcp47: "pag-PH" },
    { code: "pap-CW", name: "Papiamento", bcp47: "pap-CW" },
    { code: "ps-PK", name: "Pashto", bcp47: "ps-AF" },
    { code: "fa-IR", name: "Persian", bcp47: "fa-IR" },
    { code: "pis-SB", name: "Pijin", bcp47: "pis-SB" },
    { code: "pl-PL", name: "Polish", bcp47: "pl-PL" },
    { code: "pt", name: "Portuguese", bcp47: "pt-BR" },
    { code: "pt-PT", name: "Portuguese (Portugal)", bcp47: "pt-PT" },
    { code: "pot-US", name: "Potawatomi", bcp47: "pot-US" },
    { code: "pa-IN", name: "Punjabi", bcp47: "pa-IN" },
    { code: "qu-PE", name: "Quechua", bcp47: "qu-PE" },
    { code: "rm-RO", name: "Romani", bcp47: "rm-RO" },
    { code: "ro-RO", name: "Romanian", bcp47: "ro-RO" },
    { code: "rm", name: "Romansh", bcp47: "rm-CH" },
    { code: "ru", name: "Russian", bcp47: "ru-RU" },
    { code: "sm-WS", name: "Samoan", bcp47: "sm-WS" },
    { code: "sg-CF", name: "Sango", bcp47: "sg-CF" },
    { code: "sa", name: "Sanskrit", bcp47: "sa-IN" },
    { code: "sat", name: "Santali", bcp47: "sat-IN" },
    { code: "sc", name: "Sardinian", bcp47: "sc-IT" },
    { code: "gd-GB", name: "Scottish Gaelic", bcp47: "gd-GB" },
    { code: "sr-RS", name: "Serbian", bcp47: "sr-RS" },
    { code: "crs-SC", name: "Seselwa Creole French", bcp47: "crs-SC" },
    { code: "st-ST", name: "Sesotho", bcp47: "st-ZA" },
    { code: "sn-ZW", name: "Shona", bcp47: "sn-ZW" },
    { code: "scn", name: "Sicilian", bcp47: "scn-IT" },
    { code: "sd", name: "Sindhi", bcp47: "sd-PK" },
    { code: "si-LK", name: "Sinhala", bcp47: "si-LK" },
    { code: "sk-SK", name: "Slovak", bcp47: "sk-SK" },
    { code: "sl-SI", name: "Slovenian", bcp47: "sl-SI" },
    { code: "so-SO", name: "Somali", bcp47: "so-SO" },
    { code: "es", name: "Spanish", bcp47: "es-ES" },
    { code: "es-AR", name: "Spanish (Argentina)", bcp47: "es-AR" },
    { code: "es-419", name: "Spanish (Latin America)", bcp47: "es-419" },
    { code: "es-MX", name: "Spanish (Mexico)", bcp47: "es-MX" },
    { code: "su", name: "Sundanese", bcp47: "su-ID" },
    { code: "sw-SZ", name: "Swahili", bcp47: "sw-KE" },
    { code: "ss", name: "Swati", bcp47: "ss-ZA" },
    { code: "sv-SE", name: "Swedish", bcp47: "sv-SE" },
    { code: "syc-TR", name: "Syriac (Aramaic)", bcp47: "syc-TR" },
    { code: "tl-PH", name: "Tagalog", bcp47: "tl-PH" },
    { code: "tg-TJ", name: "Tajik", bcp47: "tg-TJ" },
    { code: "tmh-DZ", name: "Tamashek (Tuareg)", bcp47: "tmh-DZ" },
    { code: "ta-LK", name: "Tamil", bcp47: "ta-IN" },
    { code: "tt", name: "Tatar", bcp47: "tt-RU" },
    { code: "te-IN", name: "Telugu", bcp47: "te-IN" },
    { code: "tet-TL", name: "Tetum", bcp47: "tet-TL" },
    { code: "th-TH", name: "Thai", bcp47: "th-TH" },
    { code: "bo-CN", name: "Tibetan", bcp47: "bo-CN" },
    { code: "ti-TI", name: "Tigrinya", bcp47: "ti-ET" },
    { code: "tpi-PG", name: "Tok Pisin", bcp47: "tpi-PG" },
    { code: "tkl-TK", name: "Tokelauan", bcp47: "tkl-TK" },
    { code: "to-TO", name: "Tongan", bcp47: "to-TO" },
    { code: "ts", name: "Tsonga", bcp47: "ts-ZA" },
    { code: "tn-BW", name: "Tswana", bcp47: "tn-BW" },
    { code: "tr-TR", name: "Turkish", bcp47: "tr-TR" },
    { code: "tk-TM", name: "Turkmen", bcp47: "tk-TM" },
    { code: "tvl-TV", name: "Tuvaluan", bcp47: "tvl-TV" },
    { code: "tw", name: "Twi", bcp47: "tw-GH" },
    { code: "uk-UA", name: "Ukrainian", bcp47: "uk-UA" },
    { code: "ur", name: "Urdu", bcp47: "ur-PK" },
    { code: "ug", name: "Uyghur", bcp47: "ug-CN" },
    { code: "uz-UZ", name: "Uzbek", bcp47: "uz-UZ" },
    { code: "vec", name: "Venetian", bcp47: "vec-IT" },
    { code: "vi-VN", name: "Vietnamese", bcp47: "vi-VN" },
    { code: "wls-WF", name: "Wallisian", bcp47: "wls-WF" },
    { code: "war", name: "Waray", bcp47: "war-PH" },
    { code: "cy-GB", name: "Welsh", bcp47: "cy-GB" },
    { code: "vls", name: "West Flemish", bcp47: "vls-BE" },
    { code: "fy", name: "Western Frisian", bcp47: "fy-NL" },
    { code: "wo-SN", name: "Wolof", bcp47: "wo-SN" },
    { code: "xh-ZA", name: "Xhosa", bcp47: "xh-ZA" },
    { code: "yi-YD", name: "Yiddish", bcp47: "yi" },
    { code: "yo", name: "Yoruba", bcp47: "yo-NG" },
    { code: "zu-ZA", name: "Zulu", bcp47: "zu-ZA" }
];

// Default language selections
const DEFAULT_SOURCE_LANG = "en"; // English
const DEFAULT_TARGET_LANG = "hi"; // Hindi

// Maximum character limit enforced by MyMemory free public tier
const MAX_CHARS = 500;

// Automatic translation configuration
const AUTO_TRANSLATE_DELAY_MS = 300;
const REQUEST_TIMEOUT_MS = 10000;
const MAX_CACHE_ENTRIES = 100;

// OCR configuration (lazy-loaded only when user captures or uploads an image)
const TESSERACT_CDN_URL = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const ALLOWED_IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp)$/i;

// Map WordBridge source language codes to Tesseract.js tessdata language codes
const TESSERACT_LANG_MAP = {
    "af-ZA": "afr",
    "sq-AL": "sqi",
    "am-ET": "amh",
    "ar": "ara",
    "hy-AM": "hye",
    "as": "asm",
    "az-AZ": "aze",
    "eu-ES": "eus",
    "be-BY": "bel",
    "bn-IN": "ben",
    "bs-BA": "bos",
    "br-FR": "bre",
    "bg-BG": "bul",
    "my-MM": "mya",
    "ca-ES": "cat",
    "ceb-PH": "ceb",
    "chr": "chr",
    "zh": "chi_sim",
    "zh-TW": "chi_tra",
    "zh-HK": "chi_tra",
    "co": "cos",
    "hr-HR": "hrv",
    "cs-CZ": "ces",
    "da-DK": "dan",
    "dv-MV": "div",
    "nl-NL": "nld",
    "nl-BE": "nld",
    "dz-BT": "dzo",
    "en": "eng",
    "en-AU": "eng",
    "en-GB": "eng",
    "en-US": "eng",
    "eo-EU": "epo",
    "et-EE": "est",
    "fo-FO": "fao",
    "fil": "fil",
    "fi-FI": "fin",
    "fr": "fra",
    "fr-BE": "fra",
    "fr-CA": "fra",
    "gl-ES": "glg",
    "ka-GE": "kat",
    "de": "deu",
    "de-AT": "deu",
    "de-CH": "deu",
    "el-GR": "ell",
    "grc-GR": "grc",
    "gu-IN": "guj",
    "ht-HT": "hat",
    "he-IL": "heb",
    "hi": "hin",
    "hu-HU": "hun",
    "is-IS": "isl",
    "id-ID": "ind",
    "ga-IE": "gle",
    "it-IT": "ita",
    "it-CH": "ita",
    "ja": "jpn",
    "jv-ID": "jav",
    "kn-IN": "kan",
    "kk-KZ": "kaz",
    "km-KM": "khm",
    "ko-KR": "kor",
    "ku-TR": "kmr",
    "ky-KG": "kir",
    "lo-LA": "lao",
    "la-VA": "lat",
    "lv-LV": "lav",
    "lt-LT": "lit",
    "lb-LU": "ltz",
    "mk-MK": "mkd",
    "ms-MY": "msa",
    "ml-IN": "mal",
    "mt-MT": "mlt",
    "mi-NZ": "mri",
    "mr": "mar",
    "mn-MN": "mon",
    "ne-NP": "nep",
    "no-NO": "nor",
    "nb": "nor",
    "nn": "nor",
    "oc": "oci",
    "or": "ori",
    "ps-PK": "pus",
    "fa-IR": "fas",
    "pl-PL": "pol",
    "pt": "por",
    "pt-PT": "por",
    "pa-IN": "pan",
    "qu-PE": "que",
    "ro-RO": "ron",
    "ru": "rus",
    "sa": "san",
    "gd-GB": "gla",
    "sr-RS": "srp",
    "sd": "snd",
    "si-LK": "sin",
    "sk-SK": "slk",
    "sl-SI": "slv",
    "es": "spa",
    "es-AR": "spa",
    "es-419": "spa",
    "es-MX": "spa",
    "su": "sun",
    "sw-SZ": "swa",
    "sv-SE": "swe",
    "syc-TR": "syr",
    "tl-PH": "tgl",
    "tg-TJ": "tgk",
    "ta-LK": "tam",
    "tt": "tat",
    "te-IN": "tel",
    "th-TH": "tha",
    "bo-CN": "bod",
    "ti-TI": "tir",
    "to-TO": "ton",
    "tr-TR": "tur",
    "uk-UA": "ukr",
    "ur": "urd",
    "ug": "uig",
    "uz-UZ": "uzb",
    "vi-VN": "vie",
    "cy-GB": "cym",
    "fy": "fry",
    "yi-YD": "yid",
    "yo": "yor"
};

// Translation & cache state
let debounceTimer = null;
let isComposing = false;
let activeAbortController = null;
let latestTranslationRequestId = 0;
const translationCache = new Map();

// OCR & image state
let tesseractLoadPromise = null;
let ocrWorker = null;
let ocrWorkerLang = null;
let latestOcrRequestId = 0;
let activeImageObjectUrl = null;
let lastImageInputMode = "upload";

// Timer handle for clearing the temporary "Copied!" badge
let copyStatusTimer = null;

// ==========================================================================
// 2. DOM Elements Selection
// ==========================================================================
const sourceLanguageSelect = document.getElementById("sourceLanguage");
const targetLanguageSelect = document.getElementById("targetLanguage");
const sourceLanguageLabel = document.getElementById("sourceLanguageLabel");
const targetLanguageLabel = document.getElementById("targetLanguageLabel");
const swapBtn = document.getElementById("swapBtn");

const sourceTextInput = document.getElementById("sourceText");
const targetTextInput = document.getElementById("targetText");

const charCountDisplay = document.getElementById("charCount");
const statusMessageDisplay = document.getElementById("statusMessage");
const copyStatusDisplay = document.getElementById("copyStatus");

const clearBtn = document.getElementById("clearBtn");
const copyBtn = document.getElementById("copyBtn");
const speakBtn = document.getElementById("speakBtn");

const cameraBtn = document.getElementById("cameraBtn");
const uploadImageBtn = document.getElementById("uploadImageBtn");
const cameraInput = document.getElementById("cameraInput");
const imageUploadInput = document.getElementById("imageUploadInput");
const imagePreviewContainer = document.getElementById("imagePreviewContainer");
const imagePreviewImg = document.getElementById("imagePreview");
const ocrStatusDisplay = document.getElementById("ocrStatus");
const replaceImageBtn = document.getElementById("replaceImageBtn");
const removeImageBtn = document.getElementById("removeImageBtn");

// ==========================================================================
// 3. UI State Helpers
// ==========================================================================
/**
 * Sets a user-facing status message with optional styling.
 * @param {string} text - Message to display (empty string clears it)
 * @param {""|"error"|"info"} type - Visual style class
 */
function setStatusMessage(text = "", type = "") {
    statusMessageDisplay.textContent = text;
    statusMessageDisplay.className = text ? `status-message ${type}`.trim() : "status-message";
}

/**
 * Updates action buttons (Copy and Listen) based on whether translated text exists.
 */
function updateOutputActionButtons() {
    const hasTranslation = targetTextInput.value.trim().length > 0;
    copyBtn.disabled = !hasTranslation;
    speakBtn.disabled = !hasTranslation;
}

/**
 * Updates the character count display based on sourceTextInput.
 */
function updateCharacterCount() {
    const currentLength = sourceTextInput.value.length;
    charCountDisplay.textContent = `${currentLength} / ${MAX_CHARS}`;
}

/**
 * Populates a <select> dropdown from the language list.
 */
function populateLanguageDropdown(selectElement, selectedCode) {
    selectElement.innerHTML = "";
    const fragment = document.createDocumentFragment();

    SUPPORTED_LANGUAGES.forEach((lang) => {
        const option = document.createElement("option");
        option.value = lang.code;
        option.textContent = lang.name;
        if (lang.code === selectedCode) {
            option.selected = true;
        }
        fragment.appendChild(option);
    });

    selectElement.appendChild(fragment);
}

// ==========================================================================
// 3b. Lightweight Accessible Searchable Language Dropdown
// ==========================================================================
const searchableDropdowns = [];

function closeAllSearchableDropdowns(exceptInstance = null) {
    searchableDropdowns.forEach((instance) => {
        if (instance !== exceptInstance) {
            instance.close(false);
        }
    });
}

function syncAllSearchableDropdowns() {
    searchableDropdowns.forEach((instance) => instance.sync());
}

function createSearchableDropdown(selectElement, labelElement) {
    const wrapper = document.createElement("div");
    wrapper.className = "searchable-select";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.id = `${selectElement.id}Trigger`;
    trigger.className = "searchable-select-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    if (labelElement) {
        labelElement.htmlFor = trigger.id;
        trigger.setAttribute("aria-labelledby", `${labelElement.id} ${trigger.id}`);
    }

    const valueSpan = document.createElement("span");
    valueSpan.className = "searchable-select-value";

    const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    chevron.setAttribute("class", "searchable-select-chevron");
    chevron.setAttribute("viewBox", "0 0 24 24");
    chevron.setAttribute("width", "16");
    chevron.setAttribute("height", "16");
    chevron.setAttribute("fill", "none");
    chevron.setAttribute("stroke", "currentColor");
    chevron.setAttribute("stroke-width", "2");
    chevron.setAttribute("stroke-linecap", "round");
    chevron.setAttribute("stroke-linejoin", "round");
    chevron.setAttribute("aria-hidden", "true");
    const polyline = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    polyline.setAttribute("points", "6 9 12 15 18 9");
    chevron.appendChild(polyline);

    trigger.appendChild(valueSpan);
    trigger.appendChild(chevron);

    const dropdown = document.createElement("div");
    dropdown.className = "searchable-select-dropdown";
    dropdown.hidden = true;

    const searchWrap = document.createElement("div");
    searchWrap.className = "searchable-select-search-wrap";

    const searchIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    searchIcon.setAttribute("class", "searchable-select-search-icon");
    searchIcon.setAttribute("viewBox", "0 0 24 24");
    searchIcon.setAttribute("width", "14");
    searchIcon.setAttribute("height", "14");
    searchIcon.setAttribute("fill", "none");
    searchIcon.setAttribute("stroke", "currentColor");
    searchIcon.setAttribute("stroke-width", "2");
    searchIcon.setAttribute("stroke-linecap", "round");
    searchIcon.setAttribute("stroke-linejoin", "round");
    searchIcon.setAttribute("aria-hidden", "true");
    const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    circle.setAttribute("cx", "11");
    circle.setAttribute("cy", "11");
    circle.setAttribute("r", "8");
    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("x1", "21");
    line.setAttribute("y1", "21");
    line.setAttribute("x2", "16.65");
    line.setAttribute("y2", "16.65");
    searchIcon.appendChild(circle);
    searchIcon.appendChild(line);

    const searchInput = document.createElement("input");
    searchInput.type = "text";
    searchInput.className = "searchable-select-search";
    searchInput.placeholder = "Search language...";
    searchInput.setAttribute("aria-label", "Search language");
    searchInput.autocomplete = "off";

    searchWrap.appendChild(searchIcon);
    searchWrap.appendChild(searchInput);

    const list = document.createElement("ul");
    list.className = "searchable-select-list";
    list.setAttribute("role", "listbox");
    list.id = `${selectElement.id}Listbox`;
    trigger.setAttribute("aria-controls", list.id);

    dropdown.appendChild(searchWrap);
    dropdown.appendChild(list);

    wrapper.appendChild(trigger);
    wrapper.appendChild(dropdown);
    selectElement.insertAdjacentElement("afterend", wrapper);

    let isOpen = false;
    let activeIndex = -1;
    let filteredLanguages = SUPPORTED_LANGUAGES;

    function syncDisplay() {
        const selected = SUPPORTED_LANGUAGES.find((l) => l.code === selectElement.value);
        valueSpan.textContent = selected ? selected.name : "";
    }

    function updateActiveHighlight() {
        const items = list.querySelectorAll(".searchable-select-option");
        items.forEach((item, idx) => {
            item.classList.toggle("is-active", idx === activeIndex);
        });
        if (activeIndex >= 0 && items[activeIndex]) {
            items[activeIndex].scrollIntoView({ block: "nearest" });
        }
    }

    function renderOptions(query = "") {
        const normalized = query.trim().toLowerCase();
        filteredLanguages = normalized
            ? SUPPORTED_LANGUAGES.filter(
                  (lang) =>
                      lang.name.toLowerCase().includes(normalized) ||
                      lang.code.toLowerCase().includes(normalized)
              )
            : SUPPORTED_LANGUAGES;

        list.innerHTML = "";
        const fragment = document.createDocumentFragment();

        if (filteredLanguages.length === 0) {
            activeIndex = -1;
            const emptyItem = document.createElement("li");
            emptyItem.className = "searchable-select-empty";
            emptyItem.textContent = "No languages found";
            fragment.appendChild(emptyItem);
            list.appendChild(fragment);
            return;
        }

        const currentValue = selectElement.value;
        activeIndex = filteredLanguages.findIndex((l) => l.code === currentValue);
        if (activeIndex === -1 && normalized) {
            activeIndex = 0;
        }

        filteredLanguages.forEach((lang, idx) => {
            const li = document.createElement("li");
            li.className = "searchable-select-option";
            li.setAttribute("role", "option");
            li.dataset.value = lang.code;
            li.textContent = lang.name;

            const isSelected = lang.code === currentValue;
            li.setAttribute("aria-selected", isSelected ? "true" : "false");
            if (isSelected) {
                li.classList.add("is-selected");
            }
            if (idx === activeIndex) {
                li.classList.add("is-active");
            }

            li.addEventListener("click", () => {
                selectOption(lang.code);
            });

            fragment.appendChild(li);
        });

        list.appendChild(fragment);
    }

    function selectOption(code) {
        const changed = selectElement.value !== code;
        selectElement.value = code;
        syncDisplay();
        close(true);
        if (changed) {
            selectElement.dispatchEvent(new Event("change", { bubbles: true }));
        }
    }

    function open() {
        if (isOpen) return;
        closeAllSearchableDropdowns(instance);
        isOpen = true;
        dropdown.hidden = false;
        trigger.setAttribute("aria-expanded", "true");
        searchInput.value = "";
        renderOptions("");
        searchInput.focus();
        const selectedEl = list.querySelector(".is-selected");
        if (selectedEl) {
            selectedEl.scrollIntoView({ block: "nearest" });
        }
    }

    function close(restoreFocus = false) {
        if (!isOpen) return;
        isOpen = false;
        dropdown.hidden = true;
        trigger.setAttribute("aria-expanded", "false");
        searchInput.value = "";
        activeIndex = -1;
        if (restoreFocus) {
            trigger.focus();
        }
    }

    trigger.addEventListener("click", () => {
        if (isOpen) {
            close(false);
        } else {
            open();
        }
    });

    trigger.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            open();
        }
    });

    searchInput.addEventListener("input", () => {
        renderOptions(searchInput.value);
    });

    searchInput.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (filteredLanguages.length > 0) {
                activeIndex = (activeIndex + 1) % filteredLanguages.length;
                updateActiveHighlight();
            }
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (filteredLanguages.length > 0) {
                activeIndex = activeIndex <= 0 ? filteredLanguages.length - 1 : activeIndex - 1;
                updateActiveHighlight();
            }
        } else if (event.key === "Enter") {
            event.preventDefault();
            if (activeIndex >= 0 && filteredLanguages[activeIndex]) {
                selectOption(filteredLanguages[activeIndex].code);
            }
        } else if (event.key === "Escape") {
            event.preventDefault();
            close(true);
        } else if (event.key === "Tab") {
            close(false);
        }
    });

    document.addEventListener("click", (event) => {
        if (isOpen && !wrapper.contains(event.target)) {
            close(false);
        }
    });

    const instance = { sync: syncDisplay, close };
    searchableDropdowns.push(instance);
    syncDisplay();
    return instance;
}

/**
 * Validates that source and target languages are different.
 * @returns {boolean} True if languages are valid (different), false otherwise.
 */
function validateLanguagePair() {
    const sourceCode = sourceLanguageSelect.value;
    const targetCode = targetLanguageSelect.value;

    if (sourceCode === targetCode) {
        cancelPendingTranslations();
        setStatusMessage("Source and target languages cannot be the same. Please choose different languages.", "error");
        return false;
    }

    // Only clear if the current message is the identical-language error
    if (statusMessageDisplay.classList.contains("error") && 
        statusMessageDisplay.textContent.includes("cannot be the same")) {
        setStatusMessage("", "");
    }

    return true;
}

// ==========================================================================
// 4. Translation Provider Module (MyMemory API)
// ==========================================================================
/**
 * Calls the MyMemory Translation API to translate the given text.
 * All API-specific details (URL endpoint, query formatting, response validation)
 * are isolated inside this single function so providers can be swapped easily.
 *
 * @param {string} text - The text to be translated
 * @param {string} sourceCode - ISO 639-1 code of the source language (e.g. "en")
 * @param {string} targetCode - ISO 639-1 code of the target language (e.g. "hi")
 * @returns {Promise<string>} The translated text
 * @throws {Error} Specific error identifier
 */
async function translateText(text, sourceCode, targetCode, signal) {
    // 1. Build the URL safely using URLSearchParams (prevents URL injection and malformed query strings)
    const baseUrl = "https://api.mymemory.translated.net/get";
    const params = new URLSearchParams({
        q: text,
        langpair: `${sourceCode}|${targetCode}`
    });
    const requestUrl = `${baseUrl}?${params.toString()}`;

    // 2. Network Request (Check network connectivity & support cancellation)
    let response;
    try {
        response = await fetch(requestUrl, { signal });
    } catch (networkError) {
        if (networkError && networkError.name === "AbortError") {
            throw networkError;
        }
        throw new Error("NETWORK_ERROR");
    }

    // 3. HTTP Status Check
    if (!response.ok) {
        throw new Error(`HTTP_ERROR_${response.status}`);
    }

    // 4. Parse JSON
    let data;
    try {
        data = await response.json();
    } catch (parseError) {
        throw new Error("MALFORMED_JSON");
    }

    // 5. Inspect API details and translatedText for specific error patterns
    const apiStatus = Number(data.responseStatus);
    const details = (data.responseDetails || "").toUpperCase();
    const translatedText = data.responseData && data.responseData.translatedText;
    const textUpper = (typeof translatedText === "string" ? translatedText : "").toUpperCase();

    // Case (a): Query length limit exceeded (500 chars)
    if (details.includes("QUERY LENGTH LIMIT EXCEEDED") || textUpper.includes("QUERY LENGTH LIMIT EXCEEDED")) {
        throw new Error("QUERY_LENGTH_EXCEEDED");
    }

    // Case (b): Quota / rate limit exceeded
    if (data.quotaFinished === true ||
        apiStatus === 429 ||
        details.includes("YOU USED ALL AVAILABLE FREE TRANSLATIONS") ||
        textUpper.includes("YOU USED ALL AVAILABLE FREE TRANSLATIONS") ||
        details.includes("MYMEMORY WARNING:") ||
        textUpper.includes("MYMEMORY WARNING:")) {
        throw new Error("QUOTA_EXCEEDED");
    }

    // Case (c): Invalid language pair
    if (details.includes("INVALID SOURCE LANGUAGE") || 
        textUpper.includes("INVALID SOURCE LANGUAGE") ||
        details.includes("INVALID TARGET LANGUAGE") ||
        textUpper.includes("INVALID TARGET LANGUAGE")) {
        throw new Error("INVALID_LANGUAGE_PAIR");
    }

    // General API error if status is not 200
    if (apiStatus !== 200) {
        throw new Error(data.responseDetails || `API_ERROR_${apiStatus}`);
    }

    // Validate translated text is a valid non-empty string
    if (typeof translatedText !== "string" || translatedText.trim() === "") {
        throw new Error("EMPTY_RESPONSE");
    }

    // Decode HTML entities only when present using a lightweight cached textarea
    if (!translatedText.includes("&")) {
        return translatedText;
    }
    if (!decodeHtmlEntities.el) {
        decodeHtmlEntities.el = document.createElement("textarea");
    }
    decodeHtmlEntities.el.innerHTML = translatedText;
    return decodeHtmlEntities.el.value || translatedText;
}

function decodeHtmlEntities() {}

// ==========================================================================
// 5. Automatic Real-Time Translation & Bounded Cache
// ==========================================================================
function cancelPendingTranslations() {
    if (debounceTimer) {
        clearTimeout(debounceTimer);
        debounceTimer = null;
    }
    if (activeAbortController) {
        activeAbortController.abort();
        activeAbortController = null;
    }
    latestTranslationRequestId += 1;
}

function getCachedTranslation(key) {
    if (!translationCache.has(key)) return null;
    const value = translationCache.get(key);
    // Refresh LRU order
    translationCache.delete(key);
    translationCache.set(key, value);
    return value;
}

function setCachedTranslation(key, value) {
    if (translationCache.has(key)) {
        translationCache.delete(key);
    } else if (translationCache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = translationCache.keys().next().value;
        translationCache.delete(oldestKey);
    }
    translationCache.set(key, value);
}

function scheduleAutoTranslate(delayMs = AUTO_TRANSLATE_DELAY_MS) {
    if (debounceTimer) {
        clearTimeout(debounceTimer);
        debounceTimer = null;
    }

    const trimmedInput = sourceTextInput.value.trim();

    if (!trimmedInput) {
        cancelPendingTranslations();
        targetTextInput.value = "";
        updateOutputActionButtons();
        if (validateLanguagePair()) {
            setStatusMessage("", "");
        }
        return;
    }

    if (trimmedInput.length > MAX_CHARS) {
        cancelPendingTranslations();
        targetTextInput.value = "";
        updateOutputActionButtons();
        setStatusMessage(
            `Text is ${trimmedInput.length} characters, exceeding the ${MAX_CHARS}-character limit. Please edit or shorten it to translate automatically.`,
            "error"
        );
        return;
    }

    if (!validateLanguagePair()) return;

    const cacheKey = `${sourceLanguageSelect.value}|${targetLanguageSelect.value}|${trimmedInput}`;
    const cachedResult = getCachedTranslation(cacheKey);
    if (cachedResult !== null) {
        cancelPendingTranslations();
        targetTextInput.value = cachedResult;
        setStatusMessage("", "");
        updateOutputActionButtons();
        return;
    }

    debounceTimer = setTimeout(() => {
        debounceTimer = null;
        performAutoTranslation();
    }, delayMs);
}

function triggerImmediateAutoTranslate() {
    scheduleAutoTranslate(0);
}

async function performAutoTranslation() {
    if (!validateLanguagePair()) return;

    const trimmedInput = sourceTextInput.value.trim();
    if (!trimmedInput || trimmedInput.length > MAX_CHARS) return;

    const sourceLang = sourceLanguageSelect.value;
    const targetLang = targetLanguageSelect.value;
    const cacheKey = `${sourceLang}|${targetLang}|${trimmedInput}`;

    const cachedResult = getCachedTranslation(cacheKey);
    if (cachedResult !== null) {
        cancelPendingTranslations();
        targetTextInput.value = cachedResult;
        setStatusMessage("", "");
        updateOutputActionButtons();
        return;
    }

    if (activeAbortController) {
        activeAbortController.abort();
    }
    const controller = new AbortController();
    activeAbortController = controller;
    const requestId = ++latestTranslationRequestId;
    let didTimeout = false;
    const timeoutId = setTimeout(() => {
        didTimeout = true;
        controller.abort();
    }, REQUEST_TIMEOUT_MS);

    setStatusMessage("Translating...", "info");

    try {
        const translation = await translateText(
            trimmedInput,
            sourceLang,
            targetLang,
            controller.signal
        );

        // Ignore outdated responses if a newer request has started
        if (requestId !== latestTranslationRequestId) return;

        setCachedTranslation(cacheKey, translation);
        targetTextInput.value = translation;
        setStatusMessage("", "");
    } catch (err) {
        if (err && err.name === "AbortError") {
            if (!didTimeout || requestId !== latestTranslationRequestId) return;
            setStatusMessage("Translation request timed out. Please try again.", "error");
            return;
        }
        if (requestId !== latestTranslationRequestId) return;

        console.error("[Wordbridge Translation Error]:", err.message);

        let friendlyMessage = "Translation failed. Please try again in a moment.";

        if (err.message === "NETWORK_ERROR") {
            friendlyMessage = "Unable to connect. Please check your internet connection and try again.";
        } else if (err.message === "QUERY_LENGTH_EXCEEDED") {
            friendlyMessage = "Your text exceeds the 500-character limit. Please shorten your text and try again.";
        } else if (err.message === "QUOTA_EXCEEDED") {
            friendlyMessage = "Daily translation limit reached for this free public service. Please try again later.";
        } else if (err.message === "INVALID_LANGUAGE_PAIR") {
            friendlyMessage = "This language pair is not currently supported. Please select another language.";
        } else if (err.message === "EMPTY_RESPONSE" || err.message === "MALFORMED_JSON") {
            friendlyMessage = "Received an unexpected response from the translation service. Please try again.";
        }

        setStatusMessage(friendlyMessage, "error");
    } finally {
        clearTimeout(timeoutId);
        if (requestId === latestTranslationRequestId) {
            activeAbortController = null;
            updateOutputActionButtons();
        }
    }
}

// ==========================================================================
// 6. Copy to Clipboard (Required)
// ==========================================================================
async function handleCopy() {
    const textToCopy = targetTextInput.value;

    if (!textToCopy || textToCopy.trim() === "") {
        return;
    }

    function showCopyFeedback(msg, isSuccess = true) {
        copyStatusDisplay.textContent = msg;
        copyStatusDisplay.style.color = isSuccess ? "var(--color-success-text)" : "var(--color-error-text)";

        if (copyStatusTimer) {
            clearTimeout(copyStatusTimer);
        }
        copyStatusTimer = setTimeout(() => {
            copyStatusDisplay.textContent = "";
        }, 2500);
    }

    // 1. Modern Clipboard API
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
            await navigator.clipboard.writeText(textToCopy);
            showCopyFeedback("Copied!");
            return;
        } catch (clipboardErr) {
            console.warn("[Wordbridge Clipboard API failed, attempting fallback]:", clipboardErr);
        }
    }

    // 2. Fallback using document.execCommand('copy') for local file:// or legacy contexts
    try {
        targetTextInput.removeAttribute("readonly");
        targetTextInput.select();
        targetTextInput.setSelectionRange(0, 99999);
        const successful = document.execCommand("copy");
        targetTextInput.setAttribute("readonly", true);
        window.getSelection()?.removeAllRanges();

        if (successful) {
            showCopyFeedback("Copied!");
        } else {
            showCopyFeedback("Copy failed", false);
        }
    } catch (fallbackErr) {
        console.error("[Wordbridge Copy fallback failed]:", fallbackErr);
        showCopyFeedback("Copy failed", false);
    }
}

// ==========================================================================
// 7. Optional Features: Swap, Clear & Listen
// ==========================================================================
function handleSwap() {
    const tempLang = sourceLanguageSelect.value;
    sourceLanguageSelect.value = targetLanguageSelect.value;
    targetLanguageSelect.value = tempLang;
    syncAllSearchableDropdowns();

    const translatedResult = targetTextInput.value.trim();
    if (translatedResult) {
        sourceTextInput.value = translatedResult;
        targetTextInput.value = "";
        updateCharacterCount();
    }

    updateOutputActionButtons();
    if (validateLanguagePair() && sourceTextInput.value.trim()) {
        triggerImmediateAutoTranslate();
    }
}

function handleClear() {
    cancelPendingTranslations();
    removeImage();
    sourceTextInput.value = "";
    targetTextInput.value = "";
    updateCharacterCount();
    setStatusMessage("", "");
    copyStatusDisplay.textContent = "";
    updateOutputActionButtons();
    sourceTextInput.focus();
}

function handleListen() {
    const textToSpeak = targetTextInput.value.trim();
    if (!textToSpeak) return;

    if (!("speechSynthesis" in window)) {
        setStatusMessage("Text-to-speech is not supported in this browser.", "error");
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    const currentTargetCode = targetLanguageSelect.value;
    const langObj = SUPPORTED_LANGUAGES.find(l => l.code === currentTargetCode);
    const bcp47Tag = langObj ? langObj.bcp47 : currentTargetCode;
    utterance.lang = bcp47Tag;

    utterance.onstart = () => {
        speakBtn.disabled = true;
        speakBtn.textContent = "Speaking...";
    };

    utterance.onend = () => {
        speakBtn.disabled = false;
        speakBtn.textContent = "Listen";
    };

    utterance.onerror = (event) => {
        console.warn("[Wordbridge SpeechSynthesis error]:", event);
        speakBtn.disabled = false;
        speakBtn.textContent = "Listen";
        setStatusMessage("Unable to play speech for this language on your system.", "error");
    };

    window.speechSynthesis.speak(utterance);
}

// ==========================================================================
// 8. Camera Capture, Image Upload & Lazy-Loaded OCR (Tesseract.js)
// ==========================================================================
function loadTesseractLibrary() {
    if (window.Tesseract) {
        return Promise.resolve(window.Tesseract);
    }
    if (tesseractLoadPromise) {
        return tesseractLoadPromise;
    }

    tesseractLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = TESSERACT_CDN_URL;
        script.async = true;
        script.onload = () => {
            if (window.Tesseract) {
                resolve(window.Tesseract);
            } else {
                tesseractLoadPromise = null;
                reject(new Error("OCR_LOAD_FAILED"));
            }
        };
        script.onerror = () => {
            tesseractLoadPromise = null;
            reject(new Error("OCR_LOAD_FAILED"));
        };
        document.head.appendChild(script);
    });

    return tesseractLoadPromise;
}

async function getOcrWorker(ocrLang, requestId) {
    const Tesseract = await loadTesseractLibrary();

    if (ocrWorker && ocrWorkerLang === ocrLang) {
        return ocrWorker;
    }

    if (ocrWorker) {
        try {
            await ocrWorker.terminate();
        } catch (e) {
            console.warn("[Wordbridge OCR terminate warning]:", e);
        }
        ocrWorker = null;
        ocrWorkerLang = null;
    }

    const worker = await Tesseract.createWorker(ocrLang, 1, {
        logger: (m) => {
            if (requestId !== latestOcrRequestId) return;
            if (m.status === "recognizing text" && typeof m.progress === "number") {
                const pct = Math.round(m.progress * 100);
                ocrStatusDisplay.textContent = `Extracting text (${pct}%)...`;
            } else if (m.status) {
                ocrStatusDisplay.textContent = "Loading OCR model...";
            }
        }
    });

    ocrWorker = worker;
    ocrWorkerLang = ocrLang;
    return worker;
}

function validateImageFile(file) {
    if (!file) return "No image file selected.";
    const hasValidType = ALLOWED_IMAGE_TYPES.has(file.type);
    const hasValidExt = ALLOWED_IMAGE_EXTENSIONS.test(file.name || "");
    if (!hasValidType && !hasValidExt) {
        return "Unsupported image format. Please use JPG, JPEG, PNG, or WEBP.";
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
        return "Image file is too large (max 10 MB). Please choose a smaller image.";
    }
    return null;
}

function verifyImageDecodable(objectUrl) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("CORRUPTED_IMAGE"));
        img.src = objectUrl;
    });
}

function removeImage() {
    latestOcrRequestId += 1;
    if (activeImageObjectUrl) {
        URL.revokeObjectURL(activeImageObjectUrl);
        activeImageObjectUrl = null;
    }
    imagePreviewImg.removeAttribute("src");
    imagePreviewContainer.hidden = true;
    ocrStatusDisplay.textContent = "";
    cameraInput.value = "";
    imageUploadInput.value = "";
}

async function handleImageSelected(file, mode) {
    if (!file) return;
    lastImageInputMode = mode;

    const validationError = validateImageFile(file);
    if (validationError) {
        setStatusMessage(validationError, "error");
        cameraInput.value = "";
        imageUploadInput.value = "";
        return;
    }

    if (activeImageObjectUrl) {
        URL.revokeObjectURL(activeImageObjectUrl);
    }

    const objectUrl = URL.createObjectURL(file);
    activeImageObjectUrl = objectUrl;
    imagePreviewImg.src = objectUrl;
    imagePreviewContainer.hidden = false;
    ocrStatusDisplay.textContent = "Checking image...";

    const requestId = ++latestOcrRequestId;

    try {
        await verifyImageDecodable(objectUrl);
    } catch (err) {
        if (requestId !== latestOcrRequestId) return;
        removeImage();
        setStatusMessage("The selected image appears to be corrupted or unreadable.", "error");
        return;
    }

    const sourceCode = sourceLanguageSelect.value;
    const sourceLangObj = SUPPORTED_LANGUAGES.find(l => l.code === sourceCode);
    const sourceLangName = sourceLangObj ? sourceLangObj.name : sourceCode;
    const ocrLang = TESSERACT_LANG_MAP[sourceCode];

    if (!ocrLang) {
        ocrStatusDisplay.textContent = `OCR not supported for ${sourceLangName}`;
        setStatusMessage(
            `Text recognition (OCR) does not currently support ${sourceLangName}. Please select another source language or enter text manually.`,
            "error"
        );
        return;
    }

    ocrStatusDisplay.textContent = "Preparing OCR engine...";
    setStatusMessage("Extracting text from image...", "info");

    try {
        const worker = await getOcrWorker(ocrLang, requestId);
        if (requestId !== latestOcrRequestId) return;

        const result = await worker.recognize(objectUrl);
        if (requestId !== latestOcrRequestId) return;

        const extractedText = (result && result.data && result.data.text ? result.data.text : "").trim();

        if (!extractedText) {
            ocrStatusDisplay.textContent = "No readable text found";
            setStatusMessage("No readable text was found in the image. Try a clearer photo or different lighting.", "error");
            return;
        }

        if (sourceTextInput.value.trim().length > 0) {
            const shouldReplace = window.confirm(
                "Source text already contains text. Replace it with the text extracted from the image?"
            );
            if (!shouldReplace) {
                ocrStatusDisplay.textContent = "Text extracted (kept existing input)";
                setStatusMessage("", "");
                return;
            }
        }

        ocrStatusDisplay.textContent = `Extracted ${extractedText.length} characters`;
        sourceTextInput.value = extractedText;
        updateCharacterCount();
        triggerImmediateAutoTranslate();
    } catch (err) {
        if (requestId !== latestOcrRequestId) return;
        console.error("[Wordbridge OCR Error]:", err);
        ocrStatusDisplay.textContent = "OCR failed";
        if (err && err.message === "OCR_LOAD_FAILED") {
            setStatusMessage("Unable to load the OCR engine. Please check your internet connection and try again.", "error");
        } else {
            setStatusMessage("Failed to extract text from the image. Please try another image.", "error");
        }
    }
}

// ==========================================================================
// 9. Initialization
// ==========================================================================
function initApp() {
    populateLanguageDropdown(sourceLanguageSelect, DEFAULT_SOURCE_LANG);
    populateLanguageDropdown(targetLanguageSelect, DEFAULT_TARGET_LANG);

    createSearchableDropdown(sourceLanguageSelect, sourceLanguageLabel);
    createSearchableDropdown(targetLanguageSelect, targetLanguageLabel);

    validateLanguagePair();
    updateCharacterCount();
    updateOutputActionButtons();

    sourceLanguageSelect.addEventListener("change", () => {
        if (validateLanguagePair() && sourceTextInput.value.trim()) {
            triggerImmediateAutoTranslate();
        }
    });

    targetLanguageSelect.addEventListener("change", () => {
        if (validateLanguagePair() && sourceTextInput.value.trim()) {
            triggerImmediateAutoTranslate();
        }
    });

    sourceTextInput.addEventListener("compositionstart", () => {
        isComposing = true;
    });

    sourceTextInput.addEventListener("compositionend", () => {
        isComposing = false;
        updateCharacterCount();
        scheduleAutoTranslate();
    });

    sourceTextInput.addEventListener("input", () => {
        updateCharacterCount();
        if (!isComposing) {
            scheduleAutoTranslate();
        }
    });

    copyBtn.addEventListener("click", handleCopy);
    swapBtn.addEventListener("click", handleSwap);
    clearBtn.addEventListener("click", handleClear);
    speakBtn.addEventListener("click", handleListen);

    cameraBtn.addEventListener("click", () => cameraInput.click());
    uploadImageBtn.addEventListener("click", () => imageUploadInput.click());

    cameraInput.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        handleImageSelected(file, "camera");
    });

    imageUploadInput.addEventListener("change", (event) => {
        const file = event.target.files && event.target.files[0];
        handleImageSelected(file, "upload");
    });

    replaceImageBtn.addEventListener("click", () => {
        if (lastImageInputMode === "camera") {
            cameraInput.click();
        } else {
            imageUploadInput.click();
        }
    });

    removeImageBtn.addEventListener("click", () => {
        removeImage();
        if (statusMessageDisplay.classList.contains("error") &&
            (statusMessageDisplay.textContent.includes("OCR") || statusMessageDisplay.textContent.includes("image"))) {
            setStatusMessage("", "");
        }
    });
}

document.addEventListener("DOMContentLoaded", initApp);
