import { useCallback, useState } from 'react';

import type { AccordionItemData } from '@/types';
import { cn } from '@/utils';

import AccordionItem from './AccordionItem';

interface AccordionProps {
  items: AccordionItemData[];
  className?: string;
}

const Accordion = ({ items, className = '' }: AccordionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = useCallback(
    (index: number) => () => {
      setOpenIndex((current) => (current === index ? null : index));
    },
    [],
  );

  return (
    <div className={cn('flex w-full flex-col', className)}>
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          item={item}
          isOpen={openIndex === index}
          onToggle={handleToggle(index)}
        />
      ))}
    </div>
  );
};

export default Accordion;
