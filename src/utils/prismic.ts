import * as prismic from '@prismicio/client';

import type { LinkField, RichTextField } from '@prismicio/client';

export const repositoryName = import.meta.env.PRISMIC_REPO;

export const client = prismic.createClient(repositoryName, {
  accessToken: import.meta.env.PRISMIC_ACCESS_TOKEN,
  fetch: globalThis.fetch, // ensures it works in Node & browser
});

export const richTextToStrings = (
  field?: RichTextField | string[],
): string[] => {
  if (!field) return [];

  return field
    .map((node) => {
      if (typeof node === 'string') return node;
      if ('text' in node) return node.text;
      return '';
    })
    .filter(Boolean);
};

export const getWebLinkUrl = (link?: LinkField): string | undefined =>
  link?.link_type === 'Web' ? link.url : undefined;
