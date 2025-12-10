import { PrismicRichText } from '@prismicio/react';

import { cn } from '@/utils';

import type { KeyTextField, RichTextField } from '@prismicio/client';

interface Props {
  field: RichTextField | KeyTextField;
  paragraphSize?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

// Map heading sizes
const sizeClasses = {
  h2: 'text-4xl leading-11 2xl:text-5xl 2xl:leading-16',
  h3: 'text-4xl leading-11',
  h4: 'text-[length:var(--text-heading-base)] leading-7',
  h5: 'text-xl leading-7',
};

// Base classes for headings
const baseClasses = 'tracking-base font-primary font-bold text-gray';

// Paragraph size classes
const paragraphSizeClasses = {
  xs: 'text-xs leading-3 md:text-sm md:leading-6',
  sm: 'text-sm leading-6',
  md: 'text-lg leading-6',
  lg: 'text-xl leading-7',
};

const RichTextStyled = ({ field, paragraphSize = 'md', className }: Props) => {
  // If it's a KeyTextField (string or null), render it as a paragraph
  if (!field || typeof field === 'string')
    return (
      <p className={cn(paragraphSizeClasses[paragraphSize], className)}>
        {field || ''}
      </p>
    );

  // If it's a RichTextField, use PrismicRichText
  return (
    <PrismicRichText
      field={field}
      components={{
        heading2: ({ children }) => (
          <h2 className={cn(baseClasses, sizeClasses.h2, className)}>
            {children}
          </h2>
        ),
        heading3: ({ children }) => (
          <h3 className={cn(baseClasses, sizeClasses.h3, className)}>
            {children}
          </h3>
        ),
        heading4: ({ children }) => (
          <h4 className={cn(baseClasses, sizeClasses.h4, className)}>
            {children}
          </h4>
        ),
        heading5: ({ children }) => (
          <h5 className={cn(baseClasses, sizeClasses.h5, className)}>
            {children}
          </h5>
        ),
        paragraph: ({ children }) => (
          <p className={cn(paragraphSizeClasses[paragraphSize], className)}>
            {children}
          </p>
        ),
      }}
    />
  );
};

export default RichTextStyled;
