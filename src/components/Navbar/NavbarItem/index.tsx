import { HEADER_OFFSET } from '@/constants';
import type { NavbarItem as NavbarItemType } from '@/types';
import { cn } from '@/utils';

interface NavbarItemProps {
  item: NavbarItemType;
  isMobile?: boolean;
  onCloseMenu: () => void;
}

const NavbarItem = ({
  item,
  isMobile = false,
  onCloseMenu,
}: NavbarItemProps) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (item.isExternal) return;

    e.preventDefault();
    const section = document.getElementById(item.href.replace('#', ''));
    if (!section) return;

    const offset =
      window.innerWidth < 1024 ? HEADER_OFFSET.MOBILE : HEADER_OFFSET.DESKTOP;

    window.scrollTo({
      top: section.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth',
    });

    onCloseMenu();
  };

  const externalProps = item.isExternal
    ? { target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <li className={cn(!isMobile && 'px-4 py-2.5')}>
      <a
        href={item.href}
        aria-label={item.ariaLabel}
        onClick={handleLinkClick}
        {...externalProps}
        className={cn(
          'tracking-base text-gray-150 text-xl font-bold transition-colors duration-200 hover:text-white',
          isMobile ? 'block' : 'leading-7',
        )}
      >
        {item.label}
      </a>
    </li>
  );
};

export default NavbarItem;
