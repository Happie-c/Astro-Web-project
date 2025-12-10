import { useState } from 'react';

import { useDocumentListeners } from '@/hooks/useDocumentListeners';
import type { NavbarItem as NavbarItemType } from '@/types';
import { cn } from '@/utils';

import Icons from '../Icons';
import NavbarItem from './NavbarItem';

export interface NavbarProps {
  items: NavbarItemType[];
  className?: string;
  ctaButton?: {
    text: string | null;
    href: string;
    ariaLabel: string;
  };
}

const Navbar = ({ items, className, ctaButton }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  /** Close menu on Escape key or click outside */
  const handleEscape: EventListener = (e) => {
    const event = e as KeyboardEvent;

    if (event.key === 'Escape') closeMenu();
  };

  const handleClickOutside: EventListener = (e) => {
    const target = e.target as Element;

    const navbar = target.closest('[data-navbar]');
    if (!navbar) closeMenu();
  };

  useDocumentListeners(isMenuOpen, [
    ['keydown', handleEscape],
    ['click', handleClickOutside],
  ]);

  return (
    <div data-navbar>
      {/* Desktop Navigation */}
      <nav
        className={cn('hidden lg:flex', className)}
        aria-label="Global navigation"
      >
        <ul className="flex items-center">
          {items.map((item) => (
            <NavbarItem key={item.href} item={item} onCloseMenu={closeMenu} />
          ))}
        </ul>
      </nav>

      {/* Mobile/Tablet Toggle */}
      <button
        className="cursor-pointer p-2 lg:hidden"
        onClick={toggleMenu}
        aria-label="Toggle navigation menu"
        aria-expanded={isMenuOpen}
      >
        <Icons.Burger />
      </button>

      {/* Mobile/Tablet Dropdown */}
      {isMenuOpen && (
        <div className="bg-sky-850 shadow-2md fixed inset-x-0 top-16 z-50 w-full lg:hidden">
          <div className="container mx-auto px-3.75 pt-10 pb-[31px] md:px-8">
            <nav aria-label="Mobile navigation">
              <ul className="mb-8 flex flex-col gap-8">
                {items.map((item) => (
                  <NavbarItem
                    key={item.href}
                    item={item}
                    isMobile
                    onCloseMenu={closeMenu}
                  />
                ))}
              </ul>
            </nav>

            {ctaButton && (
              <a
                href={ctaButton.href}
                target="_blank"
                aria-label={ctaButton.ariaLabel}
                className="tracking-base shadow-base bg-sky-750 hover:bg-sky-650 focus:ring-sky-650 flex cursor-pointer items-center justify-center rounded-lg px-7.25 py-3.75 text-center text-xl leading-5 font-bold text-white focus:ring-1 focus:outline-none"
                onClick={closeMenu}
                rel="noreferrer"
              >
                {ctaButton.text}
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
