import { SOLUTION_STATUS } from '@/constants';

import type { ImageField, RichTextField } from '@prismicio/client';
import type { ImageMetadata } from 'astro';

export interface AccordionItemData {
  id: string;
  title: string;
  content: string[];
}

export interface LeadershipCardData {
  name: string;
  title: string;
  description: string;
  image: {
    mobile: ImageMetadata | string;
    tablet: ImageMetadata | string;
    desktop: ImageMetadata | string;
  };
  socialUrl?: string;
}

export interface FeatureBlockData {
  feature_icon_image: ImageField;
  feature_title: RichTextField;
  feature_description: RichTextField;
}

export type SolutionStatus =
  (typeof SOLUTION_STATUS)[keyof typeof SOLUTION_STATUS];

export interface SolutionData {
  data: {
    title: RichTextField;
    description: RichTextField;
    status: SolutionStatus;
    features: FeatureBlockData[];
  };
}

export interface NavbarItem {
  label: string;
  href: string;
  ariaLabel: string;
  isExternal?: boolean;
}
