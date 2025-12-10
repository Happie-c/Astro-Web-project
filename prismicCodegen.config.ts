import dotenv from 'dotenv';

import type { Config } from 'prismic-ts-codegen';

dotenv.config({ path: '.env' });

const config: Config = {
  output: './src/types/prismic-types.ts',

  repositoryName: process.env.PRISMIC_REPO as string,

  customTypesAPIToken: process.env.PRISMIC_CUSTOM_TYPES_API_TOKEN as string,

  models: {
    fetchFromRepository: true,
  },

  clientIntegration: {
    includeCreateClientInterface: false,
  },
};

export default config;
