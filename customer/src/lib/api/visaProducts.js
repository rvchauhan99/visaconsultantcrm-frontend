import { apiClient } from "./client";
import { FALLBACK_COUNTRIES, FALLBACK_PRODUCTS } from "../fallbackData";
import { getCountryFlag } from "@/components/ui/CountryFlag";
import {
  SCHENGEN_COUNTRIES_LIST,
  getSchengenCountryData,
} from "@/data/destinations/schengenData";

const IS_DEMO = process.env.NEXT_PUBLIC_ENABLE_STANDALONE_DEMO === "true";
const devLog = (...args) => {
  if (process.env.NODE_ENV !== "production") {
    console.log(...args);
  }
};

// Map country codes (2-letter & slugs) to backend product UUIDs & country codes
export const SCHENGEN_BACKEND_PRODUCT_ID =
  "7906978e-7871-419f-bbca-446d709d4b00";

export const SCHENGEN_COUNTRIES_PRODUCT_MAP = {
  // Switzerland
  ch: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Switzerland",
    slug: "switzerland",
    schengen: true,
  },
  che: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Switzerland",
    slug: "switzerland",
    schengen: true,
  },
  switzerland: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Switzerland",
    slug: "switzerland",
    schengen: true,
  },
  // Austria
  at: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Austria",
    slug: "austria",
    schengen: true,
  },
  aut: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Austria",
    slug: "austria",
    schengen: true,
  },
  austria: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Austria",
    slug: "austria",
    schengen: true,
  },
  // Belgium
  be: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Belgium",
    slug: "belgium",
    schengen: true,
  },
  bel: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Belgium",
    slug: "belgium",
    schengen: true,
  },
  belgium: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Belgium",
    slug: "belgium",
    schengen: true,
  },
  // Bulgaria
  bg: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Bulgaria",
    slug: "bulgaria",
    schengen: true,
  },
  bgr: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Bulgaria",
    slug: "bulgaria",
    schengen: true,
  },
  bulgaria: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Bulgaria",
    slug: "bulgaria",
    schengen: true,
  },
  // Croatia
  hr: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Croatia",
    slug: "croatia",
    schengen: true,
  },
  hrv: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Croatia",
    slug: "croatia",
    schengen: true,
  },
  croatia: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Croatia",
    slug: "croatia",
    schengen: true,
  },
  // Czech Republic
  cz: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Czech Republic",
    slug: "czech-republic",
    schengen: true,
  },
  cze: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Czech Republic",
    slug: "czech-republic",
    schengen: true,
  },
  "czech-republic": {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Czech Republic",
    slug: "czech-republic",
    schengen: true,
  },
  czechia: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Czech Republic",
    slug: "czech-republic",
    schengen: true,
  },
  // Denmark
  dk: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Denmark",
    slug: "denmark",
    schengen: true,
  },
  dnk: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Denmark",
    slug: "denmark",
    schengen: true,
  },
  denmark: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Denmark",
    slug: "denmark",
    schengen: true,
  },
  // Estonia
  ee: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Estonia",
    slug: "estonia",
    schengen: true,
  },
  est: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Estonia",
    slug: "estonia",
    schengen: true,
  },
  estonia: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Estonia",
    slug: "estonia",
    schengen: true,
  },
  // Finland
  fi: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Finland",
    slug: "finland",
    schengen: true,
  },
  fin: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Finland",
    slug: "finland",
    schengen: true,
  },
  finland: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Finland",
    slug: "finland",
    schengen: true,
  },
  // France
  fr: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "France",
    slug: "france",
    schengen: true,
  },
  fra: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "France",
    slug: "france",
    schengen: true,
  },
  france: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "France",
    slug: "france",
    schengen: true,
  },
  // Germany
  de: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Germany",
    slug: "germany",
    schengen: true,
  },
  deu: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Germany",
    slug: "germany",
    schengen: true,
  },
  germany: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Germany",
    slug: "germany",
    schengen: true,
  },
  // Greece
  gr: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Greece",
    slug: "greece",
    schengen: true,
  },
  grc: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Greece",
    slug: "greece",
    schengen: true,
  },
  greece: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Greece",
    slug: "greece",
    schengen: true,
  },
  // Hungary
  hu: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Hungary",
    slug: "hungary",
    schengen: true,
  },
  hun: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Hungary",
    slug: "hungary",
    schengen: true,
  },
  hungary: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Hungary",
    slug: "hungary",
    schengen: true,
  },
  // Iceland
  is: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Iceland",
    slug: "iceland",
    schengen: true,
  },
  isl: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Iceland",
    slug: "iceland",
    schengen: true,
  },
  iceland: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Iceland",
    slug: "iceland",
    schengen: true,
  },
  // Italy
  it: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Italy",
    slug: "italy",
    schengen: true,
  },
  ita: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Italy",
    slug: "italy",
    schengen: true,
  },
  italy: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Italy",
    slug: "italy",
    schengen: true,
  },
  // Latvia
  lv: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Latvia",
    slug: "latvia",
    schengen: true,
  },
  lva: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Latvia",
    slug: "latvia",
    schengen: true,
  },
  latvia: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Latvia",
    slug: "latvia",
    schengen: true,
  },
  // Liechtenstein
  li: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Liechtenstein",
    slug: "liechtenstein",
    schengen: true,
  },
  lie: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Liechtenstein",
    slug: "liechtenstein",
    schengen: true,
  },
  liechtenstein: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Liechtenstein",
    slug: "liechtenstein",
    schengen: true,
  },
  // Lithuania
  lt: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Lithuania",
    slug: "lithuania",
    schengen: true,
  },
  ltu: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Lithuania",
    slug: "lithuania",
    schengen: true,
  },
  lithuania: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Lithuania",
    slug: "lithuania",
    schengen: true,
  },
  // Luxembourg
  lu: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Luxembourg",
    slug: "luxembourg",
    schengen: true,
  },
  lux: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Luxembourg",
    slug: "luxembourg",
    schengen: true,
  },
  luxembourg: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Luxembourg",
    slug: "luxembourg",
    schengen: true,
  },
  // Malta
  mt: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Malta",
    slug: "malta",
    schengen: true,
  },
  mlt: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Malta",
    slug: "malta",
    schengen: true,
  },
  malta: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Malta",
    slug: "malta",
    schengen: true,
  },
  // Netherlands
  nl: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Netherlands",
    slug: "netherlands",
    schengen: true,
  },
  nld: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Netherlands",
    slug: "netherlands",
    schengen: true,
  },
  netherlands: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Netherlands",
    slug: "netherlands",
    schengen: true,
  },
  // Norway
  no: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Norway",
    slug: "norway",
    schengen: true,
  },
  nor: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Norway",
    slug: "norway",
    schengen: true,
  },
  norway: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Norway",
    slug: "norway",
    schengen: true,
  },
  // Poland
  pl: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Poland",
    slug: "poland",
    schengen: true,
  },
  pol: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Poland",
    slug: "poland",
    schengen: true,
  },
  poland: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Poland",
    slug: "poland",
    schengen: true,
  },
  // Portugal
  pt: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Portugal",
    slug: "portugal",
    schengen: true,
  },
  prt: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Portugal",
    slug: "portugal",
    schengen: true,
  },
  portugal: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Portugal",
    slug: "portugal",
    schengen: true,
  },
  // Romania
  ro: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Romania",
    slug: "romania",
    schengen: true,
  },
  rou: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Romania",
    slug: "romania",
    schengen: true,
  },
  romania: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Romania",
    slug: "romania",
    schengen: true,
  },
  // Slovakia
  sk: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Slovakia",
    slug: "slovakia",
    schengen: true,
  },
  svk: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Slovakia",
    slug: "slovakia",
    schengen: true,
  },
  slovakia: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Slovakia",
    slug: "slovakia",
    schengen: true,
  },
  // Slovenia
  si: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Slovenia",
    slug: "slovenia",
    schengen: true,
  },
  svn: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Slovenia",
    slug: "slovenia",
    schengen: true,
  },
  slovenia: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Slovenia",
    slug: "slovenia",
    schengen: true,
  },
  // Spain
  es: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Spain",
    slug: "spain",
    schengen: true,
  },
  esp: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Spain",
    slug: "spain",
    schengen: true,
  },
  spain: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Spain",
    slug: "spain",
    schengen: true,
  },
  // Sweden
  se: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Sweden",
    slug: "sweden",
    schengen: true,
  },
  swe: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Sweden",
    slug: "sweden",
    schengen: true,
  },
  sweden: {
    code: "SCH",
    id: SCHENGEN_BACKEND_PRODUCT_ID,
    name: "Sweden",
    slug: "sweden",
    schengen: true,
  },
};

export const KNOWN_COUNTRY_PRODUCT_MAP = {
  ...SCHENGEN_COUNTRIES_PRODUCT_MAP,
  gb: {
    code: "GBR",
    id: "285c0990-da0a-435a-9da0-fdf2dcb1f180",
    name: "United Kingdom",
  },
  gbr: {
    code: "GBR",
    id: "285c0990-da0a-435a-9da0-fdf2dcb1f180",
    name: "United Kingdom",
  },
  uk: {
    code: "GBR",
    id: "285c0990-da0a-435a-9da0-fdf2dcb1f180",
    name: "United Kingdom",
  },
  ca: {
    code: "CAN",
    id: "51df0a42-73bf-47fe-91d3-db9babcb0e9f",
    name: "Canada",
  },
  can: {
    code: "CAN",
    id: "51df0a42-73bf-47fe-91d3-db9babcb0e9f",
    name: "Canada",
  },
  canada: {
    code: "CAN",
    id: "51df0a42-73bf-47fe-91d3-db9babcb0e9f",
    name: "Canada",
  },
  nz: {
    code: "NZL",
    id: "389996dd-5a88-40eb-a620-caa6e9c3bc07",
    name: "New Zealand",
  },
  nzl: {
    code: "NZL",
    id: "389996dd-5a88-40eb-a620-caa6e9c3bc07",
    name: "New Zealand",
  },
  "new-zealand": {
    code: "NZL",
    id: "389996dd-5a88-40eb-a620-caa6e9c3bc07",
    name: "New Zealand",
  },
  newzealand: {
    code: "NZL",
    id: "389996dd-5a88-40eb-a620-caa6e9c3bc07",
    name: "New Zealand",
  },
  my: {
    code: "MYS",
    id: "698835f0-7dc7-4227-a995-a673e588f638",
    name: "Malaysia",
  },
  mys: {
    code: "MYS",
    id: "698835f0-7dc7-4227-a995-a673e588f638",
    name: "Malaysia",
  },
  malaysia: {
    code: "MYS",
    id: "698835f0-7dc7-4227-a995-a673e588f638",
    name: "Malaysia",
  },
  th: {
    code: "THA",
    id: "832080a9-dd2a-4600-91be-7ac10b1a424f",
    name: "Thailand",
  },
  tha: {
    code: "THA",
    id: "832080a9-dd2a-4600-91be-7ac10b1a424f",
    name: "Thailand",
  },
  thailand: {
    code: "THA",
    id: "832080a9-dd2a-4600-91be-7ac10b1a424f",
    name: "Thailand",
  },
  ae: {
    code: "ARE",
    id: "8176f70f-1c46-4dae-9bb3-02cbacbe143b",
    name: "United Arab Emirates",
  },
  are: {
    code: "ARE",
    id: "8176f70f-1c46-4dae-9bb3-02cbacbe143b",
    name: "United Arab Emirates",
  },
  us: {
    code: "USA",
    id: "e407d549-21b7-4b5f-8611-acc1f1644ec7",
    name: "United States",
  },
  usa: {
    code: "USA",
    id: "e407d549-21b7-4b5f-8611-acc1f1644ec7",
    name: "United States",
  },
  "united-states": {
    code: "USA",
    id: "e407d549-21b7-4b5f-8611-acc1f1644ec7",
    name: "United States",
  },
  au: {
    code: "AUS",
    id: "704af139-bd53-40ac-92e6-2c6d19463b04",
    name: "Australia",
  },
  aus: {
    code: "AUS",
    id: "704af139-bd53-40ac-92e6-2c6d19463b04",
    name: "Australia",
  },
  australia: {
    code: "AUS",
    id: "704af139-bd53-40ac-92e6-2c6d19463b04",
    name: "Australia",
  },
  prod_au_tourist: {
    code: "AUS",
    id: "704af139-bd53-40ac-92e6-2c6d19463b04",
    name: "Australia",
  },
  jp: {
    code: "JPN",
    id: "eee05d6a-81e2-4793-90a7-f8eb7a153427",
    name: "Japan",
  },
  jpn: {
    code: "JPN",
    id: "eee05d6a-81e2-4793-90a7-f8eb7a153427",
    name: "Japan",
  },
  japan: {
    code: "JPN",
    id: "eee05d6a-81e2-4793-90a7-f8eb7a153427",
    name: "Japan",
  },
  sg: {
    code: "SGP",
    id: "44cc45fd-8af7-4866-b694-189fc38a10ad",
    name: "Singapore",
  },
  sgp: {
    code: "SGP",
    id: "44cc45fd-8af7-4866-b694-189fc38a10ad",
    name: "Singapore",
  },
  singapore: {
    code: "SGP",
    id: "44cc45fd-8af7-4866-b694-189fc38a10ad",
    name: "Singapore",
  },
  ge: {
    code: "GEO",
    id: "ca756400-f6ad-4e71-a6b2-a970d85bbee7",
    name: "Georgia",
  },
  geo: {
    code: "GEO",
    id: "ca756400-f6ad-4e71-a6b2-a970d85bbee7",
    name: "Georgia",
  },
  georgia: {
    code: "GEO",
    id: "ca756400-f6ad-4e71-a6b2-a970d85bbee7",
    name: "Georgia",
  },
  uae: {
    code: "ARE",
    id: "8176f70f-1c46-4dae-9bb3-02cbacbe143b",
    name: "United Arab Emirates",
  },
  dubai: {
    code: "ARE",
    id: "8176f70f-1c46-4dae-9bb3-02cbacbe143b",
    name: "United Arab Emirates",
  },
};

// Lightweight cache store
const cacheStore = {
  countries: null,
  countriesTimestamp: 0,
  products: null,
  productsTimestamp: 0,
  details: new Map(),
};
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

export const visaProductsApi = {
  // GET /api/visa-products/countries
  async getCountries(params = {}) {
    const now = Date.now();
    if (
      !params.q &&
      cacheStore.countries &&
      now - cacheStore.countriesTimestamp < CACHE_TTL_MS
    ) {
      return cacheStore.countries;
    }

    try {
      const response = await apiClient.get("/visa-products/countries", {
        params,
      });
      let items =
        response.data?.items ||
        (Array.isArray(response.data) ? response.data : []);
      items = items.map((c) => ({
        ...c,
        flag: getCountryFlag(c.code || c.name, c.flag),
      }));
      if (items.length > 0 && !params.q) {
        cacheStore.countries = items;
        cacheStore.countriesTimestamp = now;
      }
      devLog("Countries in visa products = ", response.data);
      return items;
    } catch (error) {
      if (IS_DEMO) {
        let countries = [...FALLBACK_COUNTRIES];
        if (params.q) {
          const q = params.q.toLowerCase();
          countries = countries.filter(
            (c) =>
              c.name.toLowerCase().includes(q) ||
              c.code.toLowerCase().includes(q),
          );
        }
        return countries;
      }
      throw error;
    }
  },

  // Helper to expand all destinations and ensure every European country is present
  _expandAllDestinations(rawItems) {
    const popularOrder = [
      "switzerland",
      "france",
      "germany",
      "italy",
      "spain",
      "austria",
      "netherlands",
      "greece",
      "portugal",
      "denmark",
      "norway",
      "sweden",
      "belgium",
      "finland",
      "poland",
      "czech-republic",
      "hungary",
      "iceland",
      "croatia",
      "ireland",
      "romania",
      "bulgaria",
      "luxembourg",
      "malta",
      "slovakia",
      "slovenia",
      "estonia",
      "latvia",
      "lithuania",
      "liechtenstein",
    ];

    let items = (rawItems || []).map((p) => {
      const resolvedFlag = getCountryFlag(
        p.country_code || p.country_name,
        p.country_flag || p.flag,
      );
      const code = (p.country_code || "").toUpperCase();
      const name = (p.country_name || "").toLowerCase();
      const id = String(p.id || "").toLowerCase();

      let directRoute = p.route || null;
      if (!directRoute) {
        if (
          code === "US" ||
          code === "USA" ||
          name === "united states" ||
          name === "usa" ||
          id === "prod_us_tourist"
        ) {
          directRoute = "/usa";
        } else if (
          code === "AU" ||
          code === "AUS" ||
          name === "australia" ||
          id === "prod_au_tourist"
        ) {
          directRoute = "/australia";
        } else if (
          code === "TH" ||
          name === "thailand" ||
          id === "prod_th_tourist"
        ) {
          directRoute = "/thailand";
        } else if (
          code === "MY" ||
          name === "malaysia" ||
          id === "prod_my_tourist"
        ) {
          directRoute = "/malaysia";
        } else if (
          code === "CA" ||
          name === "canada" ||
          id === "prod_ca_sticker"
        ) {
          directRoute = "/canada";
        } else if (
          code === "NZ" ||
          name === "new zealand" ||
          id === "prod_nz_tourist"
        ) {
          directRoute = "/new-zealand";
        } else if (
          code === "GB" ||
          code === "UK" ||
          name === "united kingdom" ||
          id === "prod_uk_tourist"
        ) {
          directRoute = "/uk";
        } else if (
          code === "CH" ||
          name === "switzerland" ||
          id === "prod_ch_tourist"
        ) {
          directRoute = "/switzerland";
        }
      }

      return {
        ...p,
        route: directRoute,
        flag: resolvedFlag,
        country_flag: resolvedFlag,
      };
    });

    // Base Schengen product details to inherit pricing and specs
    const schengenBase = items.find(
      (p) =>
        p.id === SCHENGEN_BACKEND_PRODUCT_ID ||
        p.country_code === "SCH" ||
        p.country_name?.toUpperCase().includes("SCHENGEN"),
    );

    const sortedSchengen = [...SCHENGEN_COUNTRIES_LIST].sort((a, b) => {
      const idxA = popularOrder.indexOf(a.slug);
      const idxB = popularOrder.indexOf(b.slug);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.name.localeCompare(b.name);
    });

    const baseGovt = Number(
      schengenBase?.fees?.govt_fee ?? schengenBase?.govt_fee_inr ?? 9900,
    );
    const baseService = Number(
      schengenBase?.fees?.service_fee ?? schengenBase?.service_fee_inr ?? 6000,
    );
    const baseTotal = Number(
      schengenBase?.fees?.total_fee ?? baseGovt + baseService,
    );

    const europeanProducts = sortedSchengen.map((sc) => {
      const cData = getSchengenCountryData(sc.slug);
      return {
        id: `prod_schengen_${sc.slug}`,
        visa_product_id: SCHENGEN_BACKEND_PRODUCT_ID,
        country_name: sc.name,
        country_code: sc.code,
        title: `${sc.name} Schengen Tourist Visa`,
        route: `/${sc.slug}`,
        flag: sc.flag,
        country_flag: sc.flag,
        banner_image_url:
          cData?.heroImage ||
          schengenBase?.banner_image_url ||
          "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=800&q=80",
        visa_format: schengenBase?.visa_format || "sticker",
        visa_type: schengenBase?.visa_type || "Tourist",
        complexity: "Standard",
        validity_days: schengenBase?.validity_days || 90,
        stay_days: schengenBase?.stay_days || 90,
        fees: {
          govt_fee: baseGovt,
          service_fee: baseService,
          currency: "INR",
        },
        govt_fee_inr: baseGovt,
        service_fee_inr: baseService,
        total_fee_inr: baseTotal,
        sla_days: schengenBase?.sla_days || 15,
        documents: schengenBase?.documents || [
          { doc_name: "Passport Bio Page" },
          { doc_name: "Bank Statement" },
          { doc_name: "Employment Proof" },
        ],
      };
    });

    // Replace generic 'SCHENGEN (EUROPE)' card with individual European country cards
    const result = [];
    let schengenInserted = false;

    for (const item of items) {
      const isGenericSchengen =
        item.id === SCHENGEN_BACKEND_PRODUCT_ID ||
        item.country_code === "SCH" ||
        item.country_name?.toUpperCase().includes("SCHENGEN");

      if (isGenericSchengen) {
        if (!schengenInserted) {
          result.push(...europeanProducts);
          schengenInserted = true;
        }
      } else {
        result.push(item);
      }
    }

    // If items didn't have Schengen at all (e.g. offline fallback), append all European countries
    if (!schengenInserted) {
      result.push(...europeanProducts);
    }

    return result;
  },

  // GET /api/visa-products
  async getProducts(params = {}) {
    let items = [];
    devLog("Params = ", params);
    try {
      // Backend filters strictly by ISO3 (GBR, AUS, CAN, NZL, USA, etc.) when ?country= is passed.
      // Omit ?country= from the HTTP query and filter client-side with full ISO2/ISO3/name aliases.
      const apiParams = { ...params };
      delete apiParams.country;
      const response = await apiClient.get("/visa-products", {
        params: apiParams,
      });
      devLog(
        "[Backend Fees] GET /visa-products in visaProducts page response:",
        response.data,
      );
      const raw =
        response.data?.items ||
        (Array.isArray(response.data) ? response.data : []);
      items = this._expandAllDestinations(raw);
    } catch (error) {
      if (IS_DEMO) {
        items = this._expandAllDestinations(FALLBACK_PRODUCTS);
        devLog("[Backend Fees] Demo fallback /visa-products:", items);
      } else {
        console.error("[Backend Fees] GET /visa-products error:", error);
        throw error;
      }
    }

    // Apply client-side filters if specified
    if (params.country) {
      const target = params.country.toLowerCase().trim();
      const aliasGroups = [
        ["gb", "gbr", "uk", "united kingdom"],
        ["au", "aus", "australia"],
        ["ca", "can", "canada"],
        ["nz", "nzl", "new zealand", "new-zealand"],
        ["us", "usa", "united states", "united-states"],
        ["th", "tha", "thailand"],
        ["my", "mys", "malaysia"],
        ["ae", "are", "uae", "dubai", "united arab emirates"],
        ["sg", "sgp", "singapore"],
        ["jp", "jpn", "japan"],
        ["ge", "geo", "georgia"],
      ];
      const matchedGroup = aliasGroups.find((grp) => grp.includes(target));

      items = items.filter((p) => {
        const pCode = (p.country_code || "").toLowerCase().trim();
        const pName = (p.country_name || "").toLowerCase().trim();
        const pRoute = (p.route || "").replace(/^\//, "").toLowerCase().trim();
        if (matchedGroup) {
          return (
            matchedGroup.includes(pCode) ||
            matchedGroup.includes(pName) ||
            matchedGroup.includes(pRoute)
          );
        }
        return pCode === target || pName === target || pRoute === target;
      });
    }
    if (params.visa_type) {
      items = items.filter((p) => p.visa_type === params.visa_type);
    }
    if (params.visa_format) {
      items = items.filter((p) => p.visa_format === params.visa_format);
    }
    if (params.complexity) {
      items = items.filter((p) => p.complexity === params.complexity);
    }
    if (params.q) {
      const q = params.q.toLowerCase();
      items = items.filter(
        (p) =>
          p.country_name?.toLowerCase().includes(q) ||
          p.title?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.route?.toLowerCase().includes(q),
      );
    }
    // console.log("Items = ", items);
    return items;
  },

  // Fetch all visa types & pricing variants for a given country (e.g. 'GB', 'AU', 'CA', 'NZ', 'US')
  async getProductsByCountry(countryCodeOrName) {
    const items = await this.getProducts({ country: countryCodeOrName });
    devLog("items = ", items);
    const normalized = [];

    for (const p of items) {
      if (Array.isArray(p.variants) && p.variants.length > 0) {
        for (const v of p.variants) {
          const govtFee = Number(
            v.fees?.govt_fee ?? p.fees?.govt_fee ?? p.from_price?.govt_fee ?? 0,
          );
          const standardServiceFee = Number(
            v.fees?.standard_service_fee ??
              v.fees?.service_fee ??
              p.fees?.service_fee ??
              p.from_price?.service_fee ??
              0,
          );
          const yourServiceFee = Number(
            v.fees?.your_service_fee ??
              v.fees?.service_fee ??
              p.fees?.service_fee ??
              standardServiceFee,
          );
          const discountPct = Number(
            v.fees?.discount_pct ?? p.fees?.discount_pct ?? 0,
          );
          const totalPerVisa = Number(
            v.fees?.total_fee ?? govtFee + yourServiceFee,
          );

          normalized.push({
            ...p,
            variantId: v.id,
            visaType: v.label || p.title || p.visa_type,
            currency: v.fees?.currency || p.fees?.currency || "INR",
            govtFee,
            standardServiceFee,
            yourServiceFee,
            discountPct,
            totalPerVisa,
            validityDays: v.validity_days ?? p.validity_days,
            maxStayDays: v.max_stay_days ?? p.stay_days,
            processingTimeDays:
              v.processing_time_days ?? p.processing_time_days,
            pricingTier: p.pricing_tier || p.complexity || "Standard",
          });
        }
      } else {
        const govtFee = Number(
          p.fees?.govt_fee ??
            p.from_price?.govt_fee ??
            p.government_fee ??
            p.govt_fee_inr ??
            0,
        );
        const standardServiceFee = Number(
          p.fees?.standard_service_fee ??
            p.standard_service_fee ??
            p.fees?.service_fee ??
            p.from_price?.service_fee ??
            p.service_fee_inr ??
            0,
        );
        const yourServiceFee = Number(
          p.fees?.your_service_fee ??
            p.fees?.service_fee ??
            p.from_price?.service_fee ??
            p.service_fee_inr ??
            standardServiceFee,
        );
        const discountPct = Number(
          p.fees?.discount_pct ?? p.discount_percentage ?? 0,
        );
        const totalPerVisa = Number(
          p.fees?.total_fee ?? p.total_fee_inr ?? govtFee + yourServiceFee,
        );

        normalized.push({
          ...p,
          variantId: p.from_price?.variant_id || null,
          visaType: p.title || p.visa_type,
          currency: p.fees?.currency || p.currency || "INR",
          govtFee,
          standardServiceFee,
          yourServiceFee,
          discountPct,
          totalPerVisa,
          pricingTier: p.pricing_tier || p.complexity || "Standard",
        });
      }
    }

    devLog(
      `[Backend Fees] ${countryCodeOrName} fees response:`,
      normalized,
    );
    return normalized;
  },

  // GET /api/visa-products/fee-change-log
  async getFeeChangeLog(country) {
    try {
      const response = await apiClient.get("/visa-products/fee-change-log", {
        params: country ? { country } : {},
      });
      devLog(
        `[Backend Fees] GET /visa-products/fee-change-log (${country || "all"}) response:`,
        response.data,
      );
      return response.data;
    } catch (error) {
      console.warn("[Backend Fees] fee-change-log error:", error);
      return { country: country || null, items: [] };
    }
  },

  // GET /api/visa-products/{product_id}
  async getProductDetail(productId) {
    if (!productId) return FALLBACK_PRODUCTS[0];
    devLog("ProductId = ", productId);
    // Normalize lookup: if a slug/country code is passed, resolve its UUID
    const cleanKey = String(productId).toLowerCase().trim();
    const mapped = KNOWN_COUNTRY_PRODUCT_MAP[cleanKey];
    const targetId = mapped ? mapped.id : productId;
    devLog("TargetId = ", targetId);

    // Check memory cache
    if (cacheStore.details.has(cleanKey)) {
      return cacheStore.details.get(cleanKey);
    }
    if (cacheStore.details.has(targetId)) {
      const cached = cacheStore.details.get(targetId);
      if (!mapped?.schengen) return cached;
    }

    try {
      devLog("Target ID = ", targetId);
      const response = await apiClient.get(`/visa-products/${targetId}`);
      devLog(
        `[Backend Fees] GET /visa-products/${targetId} (${cleanKey}) response:`,
        response.data,
      );
      if (response.data) {
        let item = { ...response.data };
        if (mapped?.schengen && mapped?.name) {
          item.country_name = mapped.name;
          item.title = `${mapped.name} Schengen Tourist Visa (Type C)`;
          const resolvedFlag = getCountryFlag(
            cleanKey || mapped.name,
            item.country_flag || item.flag,
          );
          item.flag = resolvedFlag;
          item.country_flag = resolvedFlag;
        } else {
          const resolvedFlag = getCountryFlag(
            item.country_code || item.country_name,
            item.country_flag || item.flag,
          );
          item.flag = resolvedFlag;
          item.country_flag = resolvedFlag;
        }
        cacheStore.details.set(cleanKey, item);
        return item;
      }
    } catch (error) {
      if (IS_DEMO) {
        const query = cleanKey;
        const item = FALLBACK_PRODUCTS.find(
          (p) =>
            p.id === targetId ||
            p.visa_product_id === targetId ||
            p.country_code?.toLowerCase() === query ||
            p.country_name?.toLowerCase() === query ||
            (query && p.id?.toLowerCase().includes(query)),
        );
        if (item) return item;
        return FALLBACK_PRODUCTS[0];
      }
      throw error;
    }
  },

  // Extract and deduplicate all variants from product responses using variants[].label
  extractUniqueVariants(products) {
    if (!Array.isArray(products)) return [];
    const seenKeys = new Set();
    const result = [];
    for (const p of products) {
      if (Array.isArray(p.variants) && p.variants.length > 0) {
        for (const v of p.variants) {
          const vKey = v.id || v.label;
          if (!seenKeys.has(vKey)) {
            seenKeys.add(vKey);
            const gFee = Number(v.fees?.govt_fee ?? p.govtFee ?? 0);
            const sFee = Number(
              v.fees?.your_service_fee ??
                v.fees?.service_fee ??
                p.yourServiceFee ??
                0,
            );
            result.push({
              ...p,
              variantId: v.id,
              label: v.label,
              visaType: v.label,
              govtFee: gFee,
              standardServiceFee: Number(
                v.fees?.standard_service_fee ?? v.fees?.service_fee ?? sFee,
              ),
              yourServiceFee: sFee,
              totalPerVisa: Number(v.fees?.total_fee ?? gFee + sFee),
              validityDays: v.validity_days ?? p.validityDays,
              maxStayDays: v.max_stay_days ?? p.maxStayDays,
              processingTimeDays:
                v.processing_time_days ?? p.processingTimeDays,
              is_default: v.is_default,
            });
          }
        }
      } else {
        const oKey = p.variantId || p.id || p.visaType;
        if (!seenKeys.has(oKey)) {
          seenKeys.add(oKey);
          result.push({
            ...p,
            label: p.label || p.visaType || p.title,
          });
        }
      }
    }
    return result;
  },
};
