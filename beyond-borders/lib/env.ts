// In Next.js, public env variables are injected at build time and are safe to expose
declare const process: {
  env: {
    NEXT_PUBLIC_AMADEUS_API_KEY: string;
    NEXT_PUBLIC_AMADEUS_CLIENT_SECRET: string;
    NEXT_PUBLIC_SERPAPI_KEY: string;
  }
}

export const config = {
  AMADEUS_API_KEY: process.env.NEXT_PUBLIC_AMADEUS_API_KEY,
  AMADEUS_CLIENT_SECRET: process.env.NEXT_PUBLIC_AMADEUS_CLIENT_SECRET,
  SERPAPI_KEY: process.env.NEXT_PUBLIC_SERPAPI_KEY
} as const