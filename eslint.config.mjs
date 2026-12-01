import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const config = [
  // Build output from the Cloudflare tools. It is not source code (the Next.js preset already skips .next).
  { ignores: ['.open-next/**', '.wrangler/**'] },
  ...nextCoreWebVitals,
  {
    // The same files the preset registers its plugins for: these rules fail to load for any other file type.
    files: ['**/*.{js,jsx,mjs,ts,tsx,mts,cts}'],
    rules: {
      '@next/next/no-img-element': 'warn',
      // New React-compiler style checks: reported as warnings so they can be cleaned up gradually.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/preserve-manual-memoization': 'warn',
      'react-hooks/incompatible-library': 'warn',
      '@next/next/no-location-assign-relative-destination': 'warn',
    },
  },
];

export default config;
