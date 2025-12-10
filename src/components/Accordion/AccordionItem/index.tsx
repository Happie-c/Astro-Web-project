import { memo, useId, useLayoutEffect, useRef, useState } from 'react';

import { Icons } from '@/components';
import type { AccordionItemData } from '@/types';
import { cn } from '@/utils';

interface AccordionItemProps {
  item: AccordionItemData;
  isOpen: boolean;
  onToggle: () => void;
}

const AccordionItem = memo(({ item, isOpen, onToggle }: AccordionItemProps) => {
  const listRef = useRef<HTMLUListElement>(null);
  const [height, setHeight] = useState('0px');
  const id = useId();
  const headerId = `${id}-header`;
  const contentId = `${id}-content`;

  useLayoutEffect(() => {
    const el = listRef.current;
    if (!el) return;

    setHeight(isOpen ? `${el.scrollHeight}px` : '0px');
  }, [isOpen]);

  return (
    <>
      <button
        id={headerId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={onToggle}
        className={cn(
          'border-stroke flex w-full cursor-pointer items-center justify-between text-left text-base leading-6 font-bold text-white transition-all duration-200 focus:outline-none',
          isOpen
            ? 'bg-primary border-b-0 p-4 pb-3'
            : 'bg-secondary border-y p-4 pb-4',
        )}
      >
        {item.title}
        <span>
          <Icons.ChevronDown
            className={cn(
              'ease-accordion transition-transform duration-300',
              isOpen ? 'rotate-180 text-white' : 'text-sky-450 rotate-0',
            )}
          />
        </span>
      </button>
      <ul
        id={contentId}
        ref={listRef}
        style={{ height }}
        aria-labelledby={headerId}
        className="bg-primary border-stroke flex list-inside flex-col gap-2.5 overflow-hidden px-4 transition-[height] duration-300"
      >
        {item.content.map((listItem) => (
          <li
            key={listItem}
            className="text-gray-subtle text-lg leading-6 last:pb-4"
          >
            {listItem}
          </li>
        ))}
      </ul>
    </>
  );
});

AccordionItem.displayName = 'AccordionItem';

export default AccordionItem;
